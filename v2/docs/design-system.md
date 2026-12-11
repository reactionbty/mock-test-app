# Design system — Step 01
- Semantic CSS variables in src/design-system/tokens.css; light and dark palettes; 4px spacing scale; 8/12/16px corner radii.
- System sans font stack (Inter when available); readable body text, compact labels, strong headings. No external font requests.
- Layout: 240px desktop sidebar; 76px tablet rail; bottom navigation at 600px and below. Shared root shell persists across navigation. Main content max 1200px.
- Reuse PageHeader, Panel, FeatureLink, IconTile, ActionLink, Button, Status, EmptyState and Notice. Forms use real labels, focus outlines, 44px controls and explicit disabled states.
- No fake data or admin writes. Design preview is public until Step 02, not a protected admin system.
- Review /design-system in both themes, keyboard-only navigation, 200% zoom and 320/390/768/1440px widths. Test route navigation and theme persistence after reload. Check contrast on all final controls.
- Gate for Step 02: npm install, npm run typecheck, npm run build, browser review and visual approval. Not yet executed.
