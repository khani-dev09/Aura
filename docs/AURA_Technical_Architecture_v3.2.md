# AURA — Technical Architecture V3.2
### Companion to the AURA Design Bible V3 (Final)
Status: Draft for approval — no application code written yet
Supersedes: Architecture V2 (this document keeps everything from V2 that still holds; new/changed sections are marked **[NEW]**)

---

## 0. Guiding Principle (unchanged from V2)

Every choice below serves Chapter 1's mission for at least ten years. Frameworks and services are invisible plumbing; the design tokens, spacing, motion, and glass system from Chapter 2 remain first-party and fully under AURA's control.

---

## 1. Technology Stack (unchanged from V2)

React 18 + TypeScript, Vite, Tailwind CSS on custom tokens, Framer Motion, TanStack Query + Zustand, Dexie.js (IndexedDB), Zod, Supabase (Postgres + Auth + Storage), Cloudflare R2 + Images + Stream, Vercel hosting, vite-plugin-pwa, Vitest + Playwright.

**[NEW] Added to the stack:**

| Addition | Purpose |
|---|---|
| **TanStack Virtual** | Virtualizes Timeline, Gallery, and Search Results so only on-screen cards render, regardless of archive size. Resolves Critical Issue #3. |
| **WebAuthn / passkey support (via `@simplewebauthn`)** | Powers the redesigned unlock experience in Section 2. Falls back to Supabase email/magic-link auth on unsupported devices. |

---

## 2. [NEW] The Unlock Experience — Resolving Critical Issue #1

Rather than a generic login screen in front of AURA, the unlock moment **is** the first three seconds Chapter 1 describes — redesigned to include authentication without breaking the emotional arc:

1. App opens directly into the living background and soft moving light described in Chapter 1 — this layer requires no data and is not gated.
2. Over it, a single quiet prompt fades in — a passkey/biometric touch or a short passphrase — styled as a Glass Surface component, not a form-heavy login page.
3. On success, the prompt dissolves and the greeting/hero memory sequence continues exactly as Chapter 1 specifies.
4. On a trusted device (recognized via a signed local token), this step can be skipped entirely after the first unlock of the day, so daily use still feels instant — security without turning "opening AURA" into a chore.

This keeps the emotional promise intact: the *background* is the first impression, not a password box.

---

## 3. [NEW] Performance & Rendering Strategy — Resolving Critical Issues #2 and #3

**Blur budget.** Live `backdrop-filter` blur is reserved for surfaces the user is actively focused on: the open Memory Viewer, modals, and the navigation dock (a handful of surfaces at any moment). Cards in the scrolling Gallery/Timeline use a **pre-rendered blurred snapshot** (generated once, during the image pipeline, as a small blurred variant) instead of live blur — visually identical at rest, but costs nothing to scroll past.

**Virtualization.** Timeline, Gallery, and Search Results are rendered through TanStack Virtual. Only the visible window of cards (plus a small buffer) exists in the DOM at any time; the rest are placeholders, so archive size never affects scroll performance.

**Progressive loading, unchanged in spirit from Chapter 2:** thumbnail → medium → full resolution, with the blurhash placeholder (see Section 5) shown instantly while the real thumbnail streams in.

---

## 4. [NEW] Schema Migration Runner — Resolving Critical Issue #4

Each memory record's `schema_version` is checked on read, both in the local Dexie layer and in a Supabase Edge Function used for cloud reads:

1. A small, ordered list of migration functions lives in `data/schema/migrations/` (one file per version bump), each transforming version *N* → *N+1*.
2. On read, if a record's version is behind current, the runner applies each migration in sequence before the record reaches the UI, and the upgraded record is written back so the migration only happens once per record.
3. Migrations are pure functions with unit tests — this is where Vitest coverage is mandatory, not optional, since a bad migration silently corrupts years of memories.

---

## 5. [NEW] Sync, Idempotency & Media Deduplication — Resolving Critical Issue #5

- Every local write (new memory, new media upload, edit) is assigned a **client-generated UUID and idempotency key** before it's queued for sync. If a sync retry occurs, the server upserts on that key instead of creating a duplicate.
- Media uploads are content-addressed by a hash of the file; if the same file is uploaded twice (retry, or genuinely re-added), the existing storage object is reused rather than duplicated.
- Conflicting edits to the same field from two devices resolve by last-write-wins on `updated_at`, as in V2, but now every write also logs a lightweight edit-history entry so a future "restore previous version" feature (not built now, just not precluded) is possible.
- Blurhash placeholders (Chapter 2's "elegant loading placeholders") are generated server-side as part of the same upload job that creates thumbnail/medium/full variants — closing the gap flagged in Recommended Improvements.

---

## 6. Data Architecture (unchanged from V2, plus one addition)

Entities, relationships, and the local-first/Postgres split are unchanged from V2 Section 3.

**[NEW]** `media_asset` now includes a `content_hash` (for dedupe, Section 5) and `blur_placeholder` (generated at upload, Section 5).

**[NEW — open decision, see Section 9]** Recommend collapsing `event` into a specialized view of `collection` (a collection scoped to a date range) rather than a fourth parallel taxonomy — reduces the categorization burden on the single maintainer without losing any user-facing distinction, since Events already behave like short, date-bound Collections in every example given in Chapter 7.

---

## 7. Hosting, Image/Media Management, Long-Term Storage (unchanged from V2)

See V2 Sections 4–6 — Vercel, Supabase Auth/DB, Cloudflare R2/Images/Stream, scheduled redundant exports, and EXIF auto-fill all remain as specified.

**[NEW]** EXIF-derived GPS coordinates are stored but marked `location_visible: true/false` per memory, defaulting to visible only in the Memory Viewer's metadata panel (never in shareable exports unless explicitly toggled on) — resolves the location-exposure concern from Recommended Improvements.

**[NEW]** Accessibility: alongside Chapter 6's reduced-motion requirement, all glass surfaces define a `prefers-reduced-transparency` fallback — a solid, high-contrast surface color replacing blur/transparency — using the same design tokens, so no separate visual language has to be maintained.

---

## 8. Local-First → Cloud-Synced Evolution Path (unchanged from V2)

Phases A–C as previously defined; Section 5's idempotency/dedupe work is what makes Phase C (multi-device) safe rather than merely possible.

---

## 9. Open Decisions For You

1. Confirm or reject the Event → Collection simplification (Section 6) — this is the last schema-shaping decision before Phase 1 starts.
2. Passkey-first unlock, or start with email/magic-link and add passkeys later — either is a small change, but worth deciding up front since it affects the Section 2 first-run design.
3. Supabase vs. Cloudflare-only storage, auth method, and budget ceiling — still open from V2, unchanged.

Once approved, Phase 1 (design tokens + core components, per Chapter 9) begins under the same propose → review → approve rhythm.
