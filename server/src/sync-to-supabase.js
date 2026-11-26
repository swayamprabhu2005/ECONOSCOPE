import { createClient } from '@supabase/supabase-js';
import { all } from './db.js';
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

const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!supabaseUrl || !supabaseKey) {
  console.error('Missing SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY in .env');
  process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseKey, {
  auth: { persistSession: false }
});

const BATCH_SIZE = 500;

async function syncTable(table, query, transform = (x) => x) {
  console.log(`Syncing ${table}...`);
  const rows = all(query);
  if (!rows || rows.length === 0) {
    console.log(`  Table ${table} has 0 rows. Skipping.`);
    return;
  }

  for (let i = 0; i < rows.length; i += BATCH_SIZE) {
    const chunk = rows.slice(i, i + BATCH_SIZE).map(transform);
    const { error } = await supabase.from(table).upsert(chunk);
    if (error) {
      console.error(`  Error in ${table} at batch ${i}:`, error.message);
      throw error;
    }
  }
  console.log(`  Synced ${rows.length} rows to ${table}.`);
}

function parseJsonField(val) {
  if (!val) return null;
  try {
    return typeof val === 'string' ? JSON.parse(val) : val;
  } catch {
    return null;
  }
}

async function main() {
  console.log('Connecting to Supabase at:', supabaseUrl);

  try {
    // 1. Users
    await syncTable('users', 'SELECT * FROM users');

    // 2. Peer groups
    await syncTable('peer_groups', 'SELECT * FROM peer_groups', (r) => ({
      ...r,
      traits_json: parseJsonField(r.traits_json),
    }));

    // 3. Cells
    await syncTable('cells', 'SELECT * FROM cells', (r) => ({
      ...r,
      h3_boundary_json: parseJsonField(r.h3_boundary_json),
    }));

    // 4. Datasets
    await syncTable('datasets', 'SELECT * FROM datasets');

    // 5. Dataset versions
    await syncTable('dataset_versions', 'SELECT * FROM dataset_versions');

    // 6. Surveys
    await syncTable('surveys', 'SELECT * FROM surveys');

    // 7. Observations (19k rows)
    await syncTable('observations', 'SELECT * FROM observations');

    // 8. Alerts
    await syncTable('alerts', 'SELECT * FROM alerts', (r) => ({
      ...r,
      signals_json: parseJsonField(r.signals_json),
      confidence_json: parseJsonField(r.confidence_json),
      checks_json: parseJsonField(r.checks_json),
    }));

    // 9. Validations
    await syncTable('validations', 'SELECT * FROM validations');

    // 10. Cell Calibration
    await syncTable('cell_calibration', 'SELECT cell_id, offset as offset_val, reason, updated_at FROM cell_calibration');

    // 11. Engine Runs
    await syncTable('engine_runs', 'SELECT * FROM engine_runs', (r) => ({
      ...r,
      model_json: parseJsonField(r.model_json),
    }));

    // 12. Cell Metrics
    await syncTable('cell_metrics', 'SELECT * FROM cell_metrics');

    // 13. Cell Evidence
    await syncTable('cell_evidence', 'SELECT * FROM cell_evidence', (r) => ({
      ...r,
      json: parseJsonField(r.json),
    }));

    // 14. Activity Log
    await syncTable('activity_log', 'SELECT * FROM activity_log', (r) => ({
      ...r,
      details: parseJsonField(r.details),
    }));

    console.log('🎉 Full data migration to Supabase completed successfully!');
  } catch (err) {
    console.error('Migration failed:', err.message);
  }
}

main();
