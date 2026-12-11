# Testbank v2 — Step 01 foundation
This Next.js application lives in v2/ to preserve the existing root PWA. Deploy only this directory for the new app. Do not connect production Supabase until Step 02 security review.
## Local setup
Use Node.js 20.9+ (prefer an active LTS). Run npm install, npm run typecheck, npm run build, npm run dev from v2/.
## Scope
Responsive student/admin preview shells, semantic navigation, light/dark/system appearance, CSS design tokens, Tailwind integration and isolated routes. No production authentication, question data or management actions in this phase. Admin preview is public and contains no sensitive data.
## Next steps
1. Verify build and browser behaviour at 320/390/768/1440px, keyboard navigation, zoom, contrast and theme persistence. Establish reusable component primitives and approve visual direction.
2. Audit existing Supabase schema/RLS and create additive migrations; preserve content and avoid exposing answer keys for exam mode.
3. Admin content management and safe imports.
4. Student assessments and secure scoring.
5. Security, performance, accessibility and deployment.
## Design decisions
Use Testbank branding, restrained amber accent, system sans typography and neutral surfaces. Legacy root HTML and PWA remain unchanged. No question generation or import.
