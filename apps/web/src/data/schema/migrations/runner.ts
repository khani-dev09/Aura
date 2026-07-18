import { CURRENT_SCHEMA_VERSION, type Versioned } from '@data/schema/schema-version';

/**
 * A migration upgrades a record from its version to version + 1.
 * Add one file per version bump (e.g. 001-add-mood-field.ts) and
 * register it in `migrations` below, in order.
 */
export type Migration = (record: unknown) => unknown;

const migrations: Migration[] = [
  // 0 -> 1: no-op, this is the baseline shape.
];

/** Applies every pending migration in order until the record is current. */
export function runMigrations<T extends Versioned>(record: T): T {
  let current = record as Versioned;
  while (current.schema_version < CURRENT_SCHEMA_VERSION) {
    const migrate = migrations[current.schema_version];
    if (!migrate) break; // no migration defined — leave as-is rather than throw
    current = migrate(current) as Versioned;
  }
  return current as T;
}
