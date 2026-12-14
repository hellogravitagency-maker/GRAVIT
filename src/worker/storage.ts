import type { WorkerEnv } from './types';

export interface StoredAsset {
  body: ReadableStream;
  contentType: string;
}

export function inferAssetContentType(key: string, fallback = 'application/octet-stream'): string {
  const lower = key.toLowerCase();
  if (lower.endsWith('.pdf')) return 'application/pdf';
  if (lower.endsWith('.png')) return 'image/png';
  if (lower.endsWith('.jpg') || lower.endsWith('.jpeg')) return 'image/jpeg';
  if (lower.endsWith('.svg')) return 'image/svg+xml';
  return fallback;
}

/**
 * Stores a binary certificate or template asset in Cloudflare Workers KV and
 * records its metadata in D1 asset_index for fast strongly-consistent checks.
 */
export async function putAsset(
  env: WorkerEnv,
  key: string,
  bytes: ArrayBuffer,
  contentType: string
): Promise<void> {
  await env.CERTS_KV.put(key, bytes, {
    metadata: { contentType },
  });
  await env.DB.prepare(
    `INSERT INTO asset_index (asset_key, content_type, byte_size)
     VALUES (?, ?, ?)
     ON CONFLICT(asset_key) DO UPDATE SET
       content_type = excluded.content_type,
       byte_size = excluded.byte_size,
       created_at = strftime('%Y-%m-%dT%H:%M:%fZ', 'now')`
  )
    .bind(key, contentType, bytes.byteLength)
    .run();
}

/**
 * Checks whether an asset exists in D1 asset_index (with KV fallback).
 */
export async function hasAsset(env: WorkerEnv, key: string): Promise<boolean> {
  const row = await env.DB.prepare('SELECT 1 as found FROM asset_index WHERE asset_key = ?')
    .bind(key)
    .first<{ found: number }>();
  if (row?.found === 1) return true;

  const kvCheck = await env.CERTS_KV.getWithMetadata(key, 'stream');
  if (kvCheck.value) {
    await kvCheck.value.cancel().catch(() => {});
    return true;
  }
  return false;
}

/**
 * Streams an asset and its content-type from Cloudflare Workers KV.
 */
export async function getAsset(env: WorkerEnv, key: string): Promise<StoredAsset | null> {
  const res = await env.CERTS_KV.getWithMetadata<{ contentType?: string }>(key, 'stream');
  if (!res.value) return null;
  return {
    body: res.value,
    contentType: res.metadata?.contentType || inferAssetContentType(key),
  };
}

/**
 * Removes an asset from Cloudflare Workers KV and D1 asset_index.
 */
export async function deleteAsset(env: WorkerEnv, key: string): Promise<void> {
  await Promise.allSettled([
    env.CERTS_KV.delete(key),
    env.DB.prepare('DELETE FROM asset_index WHERE asset_key = ?').bind(key).run(),
  ]);
}
