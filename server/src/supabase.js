import { createClient } from '@supabase/supabase-js';
import { get, all } from './db.js';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const envPath = path.join(__dirname, '..', '.env');

if (fs.existsSync(envPath)) {
  const content = fs.readFileSync(envPath, 'utf8');
  for (const line of content.split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    const eqIdx = trimmed.indexOf('=');
    if (eqIdx !== -1) {
      const k = trimmed.slice(0, eqIdx).trim();
      const v = trimmed.slice(eqIdx + 1).trim();
      process.env[k] = v;
    }
  }
}

const supabaseUrl = process.env.SUPABASE_URL || '';
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY || '';

export const isConfigured = Boolean(supabaseUrl && supabaseKey);

export const supabase = isConfigured
  ? createClient(supabaseUrl, supabaseKey, { auth: { persistSession: false } })
  : null;

function safeParse(val) {
  if (!val) return null;
  try {
    return typeof val === 'string' ? JSON.parse(val) : val;
  } catch {
    return null;
  }
}

/**
 * Sync an updated or inserted alert to Supabase
 */
export async function syncAlert(alertId) {
  if (!supabase) return;
  try {
    const a = get('SELECT * FROM alerts WHERE id = ?', alertId);
    if (!a) return;
    const payload = {
      ...a,
      signals_json: safeParse(a.signals_json),
      confidence_json: safeParse(a.confidence_json),
      checks_json: safeParse(a.checks_json),
    };
    const { error } = await supabase.from('alerts').upsert(payload);
    if (error) console.error('[Supabase Sync Alert Error]', error.message);
  } catch (err) {
    console.error('[Supabase Sync Alert Exception]', err.message);
  }
}

/**
 * Sync a newly created validation to Supabase
 */
export async function syncValidation(validationId) {
  if (!supabase) return;
  try {
    const v = get('SELECT * FROM validations WHERE id = ?', validationId);
    if (!v) return;
    const { error } = await supabase.from('validations').upsert(v);
    if (error) console.error('[Supabase Sync Validation Error]', error.message);
  } catch (err) {
    console.error('[Supabase Sync Validation Exception]', err.message);
  }
}

/**
 * Sync an activity log entry to Supabase
 */
export async function syncActivity(logId) {
  if (!supabase) return;
  try {
    const row = get('SELECT * FROM activity_log WHERE id = ?', logId);
    if (!row) return;
    const payload = {
      ...row,
      details: safeParse(row.details),
    };
    const { error } = await supabase.from('activity_log').insert(payload);
    if (error) console.error('[Supabase Sync Activity Error]', error.message);
  } catch (err) {
    console.error('[Supabase Sync Activity Exception]', err.message);
  }
}

/**
 * Sync settings to Supabase
 */
export async function syncSetting(key, value) {
  if (!supabase) return;
  try {
    const { error } = await supabase.from('settings').upsert({ key, value: JSON.stringify(value) });
    if (error) console.error('[Supabase Sync Setting Error]', error.message);
  } catch (err) {
    console.error('[Supabase Sync Setting Exception]', err.message);
  }
}

export function getSupabaseConfig() {
  return {
    enabled: isConfigured,
    url: supabaseUrl,
    key: supabaseKey, // used by frontend client channel subscription
  };
}
