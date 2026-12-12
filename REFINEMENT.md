# Testbank refinement (vanilla HTML/CSS/JS)
This branch extends the original root application. No build step or framework migration is required. The existing v2/ directory is not used by the root app and was not deleted.
- Responsive desktop catalogue, wider practice and scorecard; mobile layout and light/dark appearance toggle.
- Accessible native buttons for subject/chapter/set and options, zoom enabled, keyboard focus styles.
- Practice question navigator and answer/explanation display; stable correct-option matching by original option key.
- Existing Supabase configuration, admin CRUD, CSV import, local attempt storage and PWA registration preserved. Service worker caches new stylesheet.
- No new questions or database writes performed by development.
- Next: student authentication with isolated session storage, audit actual existing RLS before cloud progress or admin changes, improve question management and add secure timed CBT through trusted database functions. Do not expose exam answer keys via public practice endpoints.
- Verification: source transformations and GitHub commit only; test browser at 320/390/768/1440px, theme after reload, all navigation, question shuffle/review/resume, admin CRUD in staging and PWA update before merging.

## Release 2
Device-local recent completed-attempt metrics, subject/chapter search, chapter context, responsive two-column desktop practice workspace, explicit unanswered-question confirmation, admin section navigation and back-to-study button. No schema changes. Browser testing remains required.

## Release 3
Reference CBT features adapted to live chapter data: configurable practice/timed mocks, deadline persistence, option clearing, explicit check, review marks, local saved question snapshots, full result review filters and compact editorial UI. Timed mock scoring +2/−0.5 is local simulation only; legacy practice API exposes answer keys. No shift data invented, no source bank uploaded, no DB changes. Live testing pending.

## Release 4 — redesigned workspace and shift tests
New stylesheet replaces prior refinement stylesheet; desktop rail, mobile navigation, dedicated assessment layout, catalogue and admin visual updates. Shift catalogue groups active questions tagged through existing source_reference as PYQ|EXAM|YYYY-MM-DD|SHIFT|ORIGINAL_NUMBER|source. Admin editor and CSV support explicit metadata. Existing untagged questions stay chapter-only. No import or schema change. Actual available counts only; source order by original number when provided. Live DB/RLS/browser checks pending; local mock scoring remains browser-side. JavaScript syntax and shift tag validation tested.
