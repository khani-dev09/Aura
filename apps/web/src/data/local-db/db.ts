import Dexie from 'dexie';

/**
 * Local-first store (Architecture V3.2, Section 6/8).
 * IndexedDB is the on-device cache and offline write buffer;
 * Postgres (Supabase) becomes the source of truth once cloud sync
 * (Phase B) is enabled. Table shapes are defined alongside the Zod
 * schemas in src/data/schema when the Memory feature is built.
 */
export class AuraDatabase extends Dexie {
  // Tables are declared here as they're implemented, e.g.:
  // memories!: Table<Memory, string>;

  constructor() {
    super('aura');
    this.version(1).stores({
      // populated starting with the Memory schema (Phase 6/7)
    });
  }
}

export const db = new AuraDatabase();
