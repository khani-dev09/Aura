/**
 * Current schema version for all versioned records (Architecture V3.2, Section 4).
 * Bump this and add a migration in ./migrations whenever a record shape changes.
 */
export const CURRENT_SCHEMA_VERSION = 1;

export interface Versioned {
  schema_version: number;
}
