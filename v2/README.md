# Testbank v2 — Step 01 foundation
This Next.js application lives in v2/ to preserve the existing root PWA. Deploy only this directory for the new app. Do not connect production Supabase until Step 02 security review.
## Local setup
Use Node.js 20.9+ (prefer an active LTS). From v2/ run npm install, npm run typecheck, npm run build, npm run dev.
## Scope
Responsive persistent student/admin preview shell, semantic design tokens, reusable UI primitives, accessible navigation, light/dark/system appearance with pre-paint initialization. Visit /design-system for interactive component examples. See docs/design-system.md for rules and acceptance checklist.
No production authentication, question data or management actions in this phase. Admin preview is public and contains no sensitive data.
## Next steps
1. Run build and type checks; browser review at 320/390/768/1440px, keyboard navigation, zoom, contrast and theme persistence; approve visual direction.
2. Audit existing Supabase schema/RLS and create additive migrations; preserve content and avoid exposing answer keys for exam mode.
3. Admin content management and safe imports.
4. Student assessments and secure scoring.
5. Security, performance, accessibility and deployment.
Legacy root HTML and PWA remain unchanged. No question generation or import.
