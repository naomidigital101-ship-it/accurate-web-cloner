import assert from 'node:assert/strict';
import { test } from 'node:test';
import { createClient } from '@supabase/supabase-js';

const url = process.env['VITE_SUPABASE_URL'];
const key = process.env['VITE_SUPABASE_PUBLISHABLE_KEY'];
assert.ok(url && key, 'Public client configuration is required');
const anonymous = createClient(url, key, {
  auth: { persistSession: false, autoRefreshToken: false },
});

test('anonymous visitors cannot read the internal image backup', async () => {
  const { data, error } = await anonymous.from('_bak_png_to_webp_20260826').select('id');
  if (error) {
    assert.equal(error.code, '42501');
  } else {
    assert.deepEqual(data, []);
  }
});

test('anonymous callers cannot bypass server validation to insert leads', async () => {
  const { error } = await anonymous.from('leads').insert({
    kind: 'request', lang: 'he', status: 'done',
    full_name: 'Security regression: this row must never be saved',
  });
  assert.equal(error?.code, '42501');
});