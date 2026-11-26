import { createClient } from '@supabase/supabase-js';
import { api } from './api.js';

let supabaseClient = null;
let realtimeChannel = null;
let isSubscribed = false;

export async function getSupabase() {
  if (supabaseClient) return supabaseClient;

  let url = import.meta.env.VITE_SUPABASE_URL;
  let key = import.meta.env.VITE_SUPABASE_ANON_KEY;

  if (!url || !key) {
    try {
      const cfg = await api('/supabase/config');
      if (cfg && cfg.enabled && cfg.url) {
        url = cfg.url;
        key = cfg.key;
      }
    } catch (e) {
      // fallback
    }
  }

  if (url && key) {
    supabaseClient = createClient(url, key, {
      auth: { persistSession: false },
      realtime: {
        params: {
          eventsPerSecond: 10,
        },
      },
    });
  }

  return supabaseClient;
}

export async function initRealtime(onEvent) {
  const sb = await getSupabase();
  if (!sb || isSubscribed) return realtimeChannel;

  realtimeChannel = sb
    .channel('econoscope-live-channel')
    .on('postgres_changes', { event: '*', schema: 'public', table: 'alerts' }, (payload) => {
      window.dispatchEvent(new CustomEvent('econoscope:live:alerts', { detail: payload }));
      if (onEvent) onEvent('alerts', payload);
    })
    .on('postgres_changes', { event: '*', schema: 'public', table: 'validations' }, (payload) => {
      window.dispatchEvent(new CustomEvent('econoscope:live:validations', { detail: payload }));
      if (onEvent) onEvent('validations', payload);
    })
    .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'activity_log' }, (payload) => {
      window.dispatchEvent(new CustomEvent('econoscope:live:activity', { detail: payload }));
      if (onEvent) onEvent('activity_log', payload);
    })
    .subscribe((status) => {
      if (status === 'SUBSCRIBED') {
        isSubscribed = true;
        window.dispatchEvent(new CustomEvent('econoscope:live:status', { detail: { status: 'connected' } }));
      } else if (status === 'CLOSED' || status === 'CHANNEL_ERROR') {
        isSubscribed = false;
        window.dispatchEvent(new CustomEvent('econoscope:live:status', { detail: { status: 'disconnected' } }));
      }
    });

  return realtimeChannel;
}
