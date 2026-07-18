/**
 * Local -> cloud sync engine (Architecture V3.2, Section 5/8).
 * Responsibilities once implemented:
 *  - queue local writes with a client-generated idempotency key
 *  - upsert on that key server-side to prevent duplicate sync retries
 *  - content-hash media uploads to dedupe identical files
 *  - resolve field-level conflicts via last-write-wins on updated_at
 * Deferred until Supabase project + auth (Phase 2 onward) exist.
 */
export {};
