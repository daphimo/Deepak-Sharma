# Brand Color & Design Guide


This guide records the styling implemented in the repository as inspected on 2026-12-26. It is a maintenance reference, not a replacement palette. The main public portfolio uses a dark charcoal/near-black foundation and vivid lime accent. Some reusable token defaults and several intentionally isolated page systems differ; those differences are called out below.

## Brand Color Palette

### Public portfolio and editorial colors

The portfolio’s repeated, most recognizable accent is `#C6FF3D`. The warm off-white and green-black shades around it form the dominant public identity. “Official” below means dominant by repeated use, not a formal brand declaration in code.

| Name / status | HEX | RGB | Purpose and observed use | Main source references |
|---|---:|---:|---|---|
| **Brand lime** (dominant primary accent) | `#C6FF3D` | `198, 255, 61` | Main CTA fill, active/hover links, focus rings, selected tabs, project callouts, scrollbar thumb, particles and animation markers. | `src/index.css`; `src/components/PublicHeader.tsx`; `src/components/OversizedClosingFooter.tsx`; `src/components/EditorialDetailFrame.tsx`; `src/components/PortfolioPreloader.tsx`; `src/components/effects/ImpactParticleField.tsx` |
| Lime hover/highlight | `#D3FF70` | `211, 255, 112` | Brighter hover fill for an intro CTA. | `src/index.css` (`.intro-why-me-link:hover`) |
| Lime shadow/animation highlight | `#BAFF4B` | `186, 255, 75` | Blog reading-progress glow and animated blog illustrations. | `src/components/blog/BlogHeader.tsx`; `src/animations/blog/featured/CommerceHeroArt.tsx` |
| Muted lime green | `#A9E51F` | `169, 229, 31` | Scrollbar hover state. | `src/index.css` |
| Lime pale copy | `#E6F9AE` | `230, 249, 174` | Inline code text on editorial article pages. | `src/index.css` (`.editorial-richtext code`) |
| Warm white | `#F1EFE8` | `241, 239, 232` | Public nav and portfolio text, technology nodes and labels. | `src/components/PublicHeader.tsx`; `src/index.css` |
| Pure white | `#FFFFFF` | `255, 255, 255` | Headings, body copy and high contrast icons across dark surfaces. Often applied through `text-white` and CSS. | `src/index.css`; `src/components/OversizedClosingFooter.tsx`; editorial and project components |
| Editorial body gray | `#D1D5DB` | `209, 213, 219` | Default body text inside inverted prose blocks. | `src/index.css` (`.prose`) |
| Editorial quote gray | `#CCCCCC` | `204, 204, 204` | Blockquote text in inverted prose. | `src/index.css` (`.prose`) |
| Soft white / secondary copy | `#E5E5E2` | `229, 229, 226` | Secondary intro content on the dark hero. | `src/index.css` |
| Deep green-black (hero) | `#10110F` | `16, 17, 15` | Intro slide, foreground on lime controls, selected intro tabs. | `src/index.css` |
| Deep charcoal (site/footer) | `#0B0C0B` | `11, 12, 11` | Editorial page canvas and oversized footer background; also translucent tooltip backing. | `src/index.css`; `src/components/OversizedClosingFooter.tsx` |
| Near-black scrollbar track | `#0A0A0B` | `10, 10, 11` | Global scrollbar track and thumb border. | `src/index.css` |
| Portfolio dark surface | `#171815` | `23, 24, 21` | Technology nodes, image preview surface. | `src/index.css` |
| Portfolio hover surface | `#1A1D15` | `26, 29, 21` | Selected/hover technology node fill. | `src/index.css` |
| Portfolio border | `#343630` | `52, 54, 48` | Technology-node border. | `src/index.css` |
| Editorial code surface | `#101210` | `16, 18, 16` | Code block background. | `src/index.css` (`.editorial-richtext pre`) |
| Editorial gradient stop | `#454844` | `69, 72, 68` | Top stop of the robot fallback radial gradient. | `src/index.css` |
| Editorial gradient stop | `#111311` | `17, 19, 17` | Bottom stop of robot fallback gradient; also project image panel background. | `src/index.css`; `src/projects/ProjectDetail.tsx` |
| Neutral gray | `#A6A7A0` | `166, 167, 160` | Small secondary labels in orbit tooltip. | `src/index.css` |
| Warm neutral | `#8B8C84` | `139, 140, 132` | Orbit ring stroke at 52% alpha. | `src/index.css` |
| Link gold (legacy/editorial token) | `#D4AF37` | `212, 175, 55` | `prose-invert` link, bullet and counter color. This is distinct from the lime links used by the editorial page and public portfolio. | `src/index.css` |
| Link gold hover | `#F6D365` | `246, 211, 101` | Hover color for `prose-invert` links. | `src/index.css` |
| Light theme canvas | `#F8FAFC` | `248, 250, 252` | `.bg-dark` override when `html.light` is present. | `src/index.css` |
| Light theme heading/text | `#0F172A` | `15, 23, 42` | Light theme `.text-white` override. | `src/index.css` |
| Light theme body text | `#1F2937` / `#334155` | `31, 41, 55` / `51, 65, 85` | Overrides for gray text classes under `html.light`. | `src/index.css` |

### Token palette (authored as OKLCH)

`src/index.css` declares generic shadcn/Tailwind semantic tokens in OKLCH, not HEX. These are not wired to the dominant public palette: `:root` is a light neutral set, and `.dark` is a separate dark neutral set. Use the semantic names in contexts that already use them; do not infer that `--primary` is the public lime.

| Token family | Light `:root` value | Dark `.dark` value | Source / observation |
|---|---|---|---|
| Background / foreground | `oklch(1 0 0)` / `oklch(0.147 0.004 49.25)` | `oklch(0.147 0.004 49.25)` / `oklch(0.985 0.001 106.423)` | `src/index.css`; mapped to `bg-background`, `text-foreground`. |
| Card / popover | white / darkest neutral | dark charcoal (`0.216…`) | `src/index.css`; semantic utility layer. |
| Primary | near-black (`0.216…`) | pale neutral (`0.923…`) | `src/index.css`; **not** the lime brand accent. |
| Secondary / muted / accent | very pale neutral; muted foreground `0.553…` | dark neutral (`0.268…`); muted foreground `0.709…` | `src/index.css`. |
| Border / input / ring | neutral `0.923…` / ring `0.709…` | white at 10% / 15%; ring `0.553…` | `src/index.css`. |
| Destructive | `oklch(0.577 0.245 27.325)` | `oklch(0.704 0.191 22.216)` | `src/index.css`; semantic error state. |
| Charts 1–5 | `0.646…`, `0.6…`, `0.398…`, `0.828…`, `0.769…` | `0.488…`, `0.696…`, `0.769…`, `0.627…`, `0.645…` | `src/index.css`; generic chart tokens, not a public brand palette. |

These OKLCH values are intentionally retained as authored rather than converted to HEX/RGB: their CSS source is the exact, authoritative representation, and the values are not used as the public palette reference.

### Separate admin palette

The admin/dashboard is a distinct, blue-accented dark UI. A later `.dashboard-shell .admin-main { background: #fff; }` override and lime brand/avatar overrides create a mixed state. These are observed implementation details, not recommendations to unify silently.

| Name | HEX | RGB | Purpose and usage | Source |
|---|---:|---:|---|---|
| Admin canvas | `#090B10` | `9, 11, 16` | Dashboard base and login background. | `src/index.css` (`.dashboard-shell`, `.admin-login`) |
| Admin sidebar | `#0C1018` | `12, 16, 24` | Sidebar base. | `src/index.css` |
| Admin card | `#111722` | `17, 23, 34` | Cards, profile, controls and login card. | `src/index.css` |
| Admin raised surface | `#161F2D` | `22, 31, 45` | Nav hover and editor toolbar. | `src/index.css` |
| Admin border | `#263244` | `38, 50, 68` | Dashboard borders and separators. | `src/index.css` |
| Admin blue | `#2563EB` | `37, 99, 235` | Brand mark/avatar, active state, focus glow and blue radial background. | `src/index.css` |
| Admin blue hover/focus | `#3B82F6` / `#60A5FA` | `59, 130, 246` / `96, 165, 250` | Icon hover border, active rail and focus outline/spinner. | `src/index.css` |
| Admin primary text | `#FFFFFF` | `255, 255, 255` | Dashboard high-contrast text. | `src/index.css` |
| Admin secondary text | `#B8C2D1` | `184, 194, 209` | Navigation and supporting text. | `src/index.css` |
| Admin muted text | `#78869A` | `120, 134, 154` | Breadcrumbs, labels and metadata. | `src/index.css` |
| Admin light override canvas | `#FFFFFF` | `255, 255, 255` | Later override makes `.admin-main` white. | `src/index.css` near the final admin theme overrides |
| Admin lime avatar | `#C6FF3D` | `198, 255, 61` | Avatar and brand mark in final override. | `src/index.css` |

## Brand Color Preview

Color swatches use inline HTML, which renders in GitHub-flavored Markdown viewers that permit inline styles. HEX values remain visible if a viewer strips those styles.

| Color | HEX | Swatch | Recommended maintenance usage (matching current use) |
|---|---|---|---|
| Brand lime | `#C6FF3D` | <span style="display:inline-block;width:4em;height:1.2em;background:#C6FF3D;border:1px solid #777"></span> | Primary public accent: CTA, active/focus/hover, key decorative motion. |
| Lime hover | `#D3FF70` | <span style="display:inline-block;width:4em;height:1.2em;background:#D3FF70;border:1px solid #777"></span> | Bright hover fill on lime controls where already specified. |
| Lime animation highlight | `#BAFF4B` | <span style="display:inline-block;width:4em;height:1.2em;background:#BAFF4B;border:1px solid #777"></span> | Small glows and animated highlights. |
| Warm white | `#F1EFE8` | <span style="display:inline-block;width:4em;height:1.2em;background:#F1EFE8;border:1px solid #777"></span> | Main public nav and dark-surface copy where a warmer white is needed. |
| White | `#FFFFFF` | <span style="display:inline-block;width:4em;height:1.2em;background:#FFFFFF;border:1px solid #777"></span> | Strong contrast and heading color on dark surfaces. |
| Deep green-black | `#10110F` | <span style="display:inline-block;width:4em;height:1.2em;background:#10110F;border:1px solid #777"></span> | Hero and dark text on lime surfaces. |
| Charcoal canvas | `#0B0C0B` | <span style="display:inline-block;width:4em;height:1.2em;background:#0B0C0B;border:1px solid #777"></span> | Editorial and footer background. |
| Node surface | `#171815` | <span style="display:inline-block;width:4em;height:1.2em;background:#171815;border:1px solid #777"></span> | Dark floating nodes and preview panels. |
| Node hover | `#1A1D15` | <span style="display:inline-block;width:4em;height:1.2em;background:#1A1D15;border:1px solid #777"></span> | Hover/selected node fill. |
| Secondary text | `#A6A7A0` | <span style="display:inline-block;width:4em;height:1.2em;background:#A6A7A0;border:1px solid #777"></span> | Small muted labels against dark surfaces. |
| Editorial legacy gold | `#D4AF37` | <span style="display:inline-block;width:4em;height:1.2em;background:#D4AF37;border:1px solid #777"></span> | Existing inverted prose links/list markers only; avoid extending without checking local context. |
| Admin blue | `#2563EB` | <span style="display:inline-block;width:4em;height:1.2em;background:#2563EB;border:1px solid #777"></span> | Admin brand and active states, scoped to dashboard. |
| Admin raised surface | `#161F2D` | <span style="display:inline-block;width:4em;height:1.2em;background:#161F2D;border:1px solid #777"></span> | Admin panels and hovered nav. |
| Admin border | `#263244` | <span style="display:inline-block;width:4em;height:1.2em;background:#263244;border:1px solid #777"></span> | Admin separation and input borders. |
| Light theme canvas | `#F8FAFC` | <span style="display:inline-block;width:4em;height:1.2em;background:#F8FAFC;border:1px solid #777"></span> | Existing `html.light` page override. |

### Gradients and translucent colors

- Robot fallback: `#454844` to `#111311`, radial gradient (`src/index.css`).
- Editorial detail page: lime at 4.5% alpha over a `#0B0C0B` base, plus white at 2.5% alpha (`src/index.css`, `.editorial-page`).
- Reference blog top wash: lime at 9% alpha and `#171914` to the scoped `--bg` (`src/content/blog-reference/blog-shared.css`).
- Public blog hero: olive lime `rgba(155,215,46,.09)` radial glow and pale lime grid `rgba(195,255,80,.022)` (`src/components/blog/BlogHeader.tsx`).
- Admin main/login: blue radial glow over `#090B10` (`src/index.css`).
- UI borders commonly use white with 8–20% alpha; shadows are mostly black with 18–40% alpha. Keep alpha context when matching these effects.

## Typography Guide

### Families and files

| Role | Family / fallback | Source and note |
|---|---|---|
| Main application/body (effective document default) | Roboto, sans-serif | Google Fonts request plus `body { font-family: "Roboto", sans-serif !important; letter-spacing: -0.8px; }` in `index.html`. This global important declaration wins over many inherited app styles. |
| Requested display family | Inter Tight, weights 400, 500, 600 | Google Fonts link in `index.html`; no local font files found. It is requested but no general `font-family: Inter Tight` declaration was found in app CSS. |
| Requested mono family | IBM Plex Mono, weights 400, 500 | Google Fonts link in `index.html`; no local font files found. Explicit mono CSS more often uses system mono stacks. |
| Admin dashboard | Inter, ui-sans-serif, system-ui, sans-serif | Explicitly set on `.dashboard-shell` in `src/index.css`; no Inter font file or separate request was found, so browser fallback may supply it. |
| System UI | `ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif` | Scoped reference article base in `src/content/blog-reference/blog-shared.css`; embedded SVG labels also use system UI. |
| Monospace | `ui-monospace, SFMono-Regular, Consolas, "Liberation Mono", Menlo, monospace` or shorter system stacks | Code, project feature labels and globe labels in `src/index.css`; used for technical/editorial accents. |

No `.woff`, `.woff2`, `.ttf` or `.otf` font files were found in `src` or `public` during inspection. The remote Google Fonts link is the only explicit hosted font source.

### Type conventions observed

- **Public headings/display:** Often white or warm white, medium-to-semibold weight, tight negative tracking. The closing footer display uses `clamp(2.7rem, 8.7vw, 8.5rem)`, weight 600, line-height `.88`, tracking `-.075em` (`src/components/OversizedClosingFooter.tsx`).
- **Hero:** Public intro sizes use `clamp()` and CSS variables in `src/index.css`; contact hero uses `clamp(1.75rem,7vw,2.4rem)` with `1.02` line-height and `-.055em` tracking (`src/components/contact/ContactPage.tsx`). Blog hero uses 45–79px responsive sizing, `.99` line-height, `-.065em` tracking and weight 750 (`src/components/blog/BlogHeader.tsx`).
- **Body and paragraphs:** Public component styles commonly pair 14–16px copy with relaxed line heights; editorial rich text leaves paragraph sizing inherited and uses `1.45em` bottom spacing. Reference blog base is 16px/1.75 and `-.01em` tracking (`src/content/blog-reference/blog-shared.css`).
- **Navigation:** Uppercase, 10px, medium weight, `.16em` tracking, lime active/hover underline with animated width; compact mode switches labels to icons (`src/components/PublicHeader.tsx`).
- **Buttons:** Generally 12–14px semibold, compact padding, near-black text on lime. See `src/components/OversizedClosingFooter.tsx`, `src/components/EditorialDetailFrame.tsx`, `src/components/contact/FreeAuditForm.tsx` and `src/components/ui/button-variants.ts`.
- **Editorial rich text:** `src/index.css` specifies h1 2.25rem/700, h2 1.75rem/600, h3 1.5rem/600, h4 1.25rem/500 for `.prose-invert`. Standalone editorial h1–h3 use responsive `clamp()` values, weight 550, 1.2 line-height, `-.025em` tracking.
- **Admin:** Compact data-dense scale: 10px breadcrumbs/labels through 18px page title, with 600–800 weights (`src/index.css`).
- **Responsive behavior:** Public titles use Tailwind responsive breakpoints and `clamp()`; nav spacing changes at `sm` and `lg`; blog hero has explicit 1050/800/480px breakpoints. Admin layout changes at 900px and 640px.

## Component Styling Guide

| Component | Current visual convention | Main implementation |
|---|---|---|
| Primary buttons | Lime fill, black/near-black text, small to modest radius (often `rounded-sm`), semibold; focus gets a 2px lime outline with offset. A few buttons have no visible hover color change. | `src/components/OversizedClosingFooter.tsx`; `src/components/EditorialDetailFrame.tsx`; `src/components/contact/FreeAuditForm.tsx`; `src/components/ui/button-variants.ts` |
| Secondary buttons | Transparent/dark fill, white or translucent white border, light text. | `src/routes/NotFoundPage.tsx`; `src/components/ui/button-variants.ts` |
| Links and CTAs | Lime for active/hover and editorial links; public nav uses animated underline. Some project links start white/translucent and turn lime. `prose-invert` retains a gold link treatment. | `src/components/PublicHeader.tsx`; `src/index.css`; `src/projects/ProjectDetail.tsx` |
| Cards and panels | Public project cards use deep charcoal surfaces, thin white/10 borders, modest radius; floating technology nodes use dark surfaces, 1px muted border and layered shadow. Reference blog cards use scoped charcoal/green tokens. | `src/projects/ProjectDetail.tsx`; `src/index.css`; `src/content/blog-reference/blog-shared.css` |
| Header/navigation | Fixed 56px public header; transparent initially, translucent black with 10px backdrop blur when compact; uppercase tiny labels, lime hover/current state. | `src/components/PublicHeader.tsx` |
| Footer | Dark charcoal, thin white/10 top divider, oversized centered headline, lime second line/CTA and lime particle wordmark. | `src/components/OversizedClosingFooter.tsx`; `src/components/ParticleText.tsx` |
| Form inputs | Contact form uses dark surfaces, zinc labels, lime submit control. Admin inputs use near-black fill and blue focus border/ring; later theme overrides affect admin presentation. | `src/components/contact/FreeAuditForm.tsx`; `src/components/contact/ContactPage.tsx`; `src/index.css` |
| Borders/dividers | Public uses white at roughly 10–20% alpha; lime used for active states and selected editorial callouts. Admin uses `#263244`. | `src/index.css`; `src/components/PublicHeader.tsx` |
| Icons | Lucide/React icon components generally inherit text color; active lime navigation; knowledge navigation explicitly switches white icons to black on selected fill. SVG illustrations use lime paths/dots. | `src/components/PublicHeader.tsx`; `src/index.css`; `src/animations/blog/` |
| Badges/labels | Small uppercase mono labels, wide tracking, often lime; admin labels use muted blue-gray. | `src/components/EditorialDetailFrame.tsx`; `src/projects/ProjectDetail.tsx`; `src/index.css` |
| Section backgrounds | Public portfolio uses near-black and specialized textured hero; editorial/blog pages add radial lime wash and grain; contact includes globe and dark overlays. | `src/index.css`; `src/components/blog/BlogHeader.tsx`; `src/components/contact/ContactPage.tsx` |
| Focus/hover | Lime focus for public portfolio and editorial routes; admin focus is blue (`#60A5FA`). Many motion transitions are 160–420ms; major entry/reveal animations run 380–760ms. Reduced motion is explicitly handled across CSS and components. | `src/index.css`; `src/components/PublicHeader.tsx`; `src/components/blog/BlogHeader.tsx` |

`src/components/ui/button-variants.ts` is the shared button variant source, but many bespoke portfolio CTAs use inline Tailwind classes and do not necessarily route through that variant.

## Visual Effects

- **Texture:** `.intro-slide::before` and `.editorial-grain` use inline SVG fractal noise. The intro layer is very subtle; editorial grain is set to `.11` opacity and `soft-light` blend (`src/index.css`).
- **Gradients:** Radial lime washes appear on editorial and blog surfaces; the robot fallback has a radial gray-to-black gradient. The admin has blue radial gradients. See gradient notes above.
- **Shadows/glow:** Black depth shadows on floating nodes, image previews and admin panels. Lime glows mark selected technology nodes, the cursor follower, globe location and blog progress. Admin uses blue focus/brand glows.
- **Glass:** Compact public header uses translucent black plus `backdrop-blur-[10px]`. Admin topbar has translucent black and 16px blur in its initial rule, but later admin overrides set backdrop-filter to none for several shell panels.
- **Particles:** Lime particles and cursor effects in portfolio; particle field canvas supports interaction and uses `mix-blend-mode: screen`. Footer particle wordmark inherits lime (`src/components/effects/ImpactParticleField.tsx`; `src/components/ParticleText.tsx`; `src/components/OversizedClosingFooter.tsx`). Blog illustrations also use lime orbit/status particles.
- **Animation:** Orbit rings spin; nodes enter and counter-rotate; intro content and robot reveal; cursor ring scales; globe location pulses; blog progress scales horizontally. Durations range from 160ms hover opacity to 2.2s globe pulses; nav transition is 260–420ms. Reduced-motion rules disable or shorten movement in `src/index.css`, and components use `useReducedMotion` in places such as `src/components/blog/BlogHeader.tsx`.
- **Radius:** Mixed, not one strict scale. Shared `--radius` is `0.625rem` (10px) in `src/index.css`; portfolio cards use `rounded-sm` through `rounded-xl`, orbit nodes are circular, admin rules normalize `rounded-xl`/`rounded-2xl` to 14px, and the login card is 18px.
- **Spacing/layout:** Tailwind utilities are the primary component styling convention, with arbitrary values for exact dimensions. Common public content widths include `max-w-7xl`; editorial article content is centered in scoped layouts; admin content maxes at 1320px. Responsive sizing uses utility breakpoints, explicit media queries and `clamp()`.
- **Global scrollbar:** Thin 8px lime thumb on near-black track, with a darker lime hover (`src/index.css`).

## Page-Specific Design

| Page / area | Styling system | Assessment |
|---|---|---|
| Public portfolio home, project details, contact | Dark green-black/charcoal surfaces, lime accent, white/warm-white copy, small uppercase mono labels. | Dominant shared public brand. Project detail pages follow the same palette, with editorial spacing and grain. |
| Blog landing and normal blog UI | Dark hero and lime accent; editorial illustrations use olive/green surfaces and status glows. | Consistent with public brand, though blog hero’s olive glow (`#9BD72E`-based) is softer than the core lime. |
| Imported/reference blog articles | Locally scoped `--bg #121311`, surfaces `#191B18`/`#20231E`, `#F7F8F4` text, `#A5AAA0` muted and `#C6FF3D` lime; Inter/system stack and 16px/1.75. | Intentional, clearly scoped article design that is close to the public brand. Its typography differs from the global Roboto declaration, but scoped `font` should control the article root. Sources: `src/content/blog-reference/blog-shared.css`, `src/content/blog-reference/blogs-inner-complex.css`, article components in `src/content/blogs/`. |
| `prose-invert` rich content | White headings, gray body, **gold** links and bullets (`#D4AF37`), while standalone `.editorial-richtext` uses lime links. | A visible legacy/inconsistent accent. It may be a separate rich-content style, but its relationship to the lime brand is not stated in code. Source: `src/index.css`. |
| Admin dashboard/login | Dark navy/blue token set with blue focus and active states; later overrides make admin main white and brand/avatar lime, with dark text overrides in parts of the shell. | Clearly separate product surface, but current cascade mixes the original blue dark theme with a later white main and lime avatar. Treat as an observed inconsistency/theme transition rather than a single coherent admin palette. Source: `src/index.css`; components under `src/admin/`. |
| Light theme | `html.light` overrides selected utility classes to slate colors and pale background. | Partial theme polish rather than a complete alternate token mapping: it changes only selected class names and may coexist with component-specific explicit colors. Source: `src/index.css`. |
| SVG/animated blog art | Illustration-specific greens, olives and neutral grays around the shared lime accent. | Intentional visual variation inside self-contained illustrations. Examples include `src/animations/blog/featured/CommerceHeroArt.tsx` and `src/animations/blog/categories/shopify-development/CustomAppHeroAnimation.tsx`. |

## Source Index

- Global imports, semantic color tokens, public special effects, editorial rich text, admin styles and cursor/globe effects: `src/index.css`.
- Document fonts, global Roboto body override and letter spacing: `index.html`.
- Public header interactions and nav colors: `src/components/PublicHeader.tsx`.
- Shared button variants: `src/components/ui/button-variants.ts`.
- Footer CTA and particle wordmark: `src/components/OversizedClosingFooter.tsx`, `src/components/ParticleText.tsx`.
- Public project cards/details and CTA: `src/projects/ProjectDetail.tsx`, `src/components/EditorialDetailFrame.tsx`, `src/projects/ProjectMobileShowcase.tsx`.
- Public blog hero: `src/components/blog/BlogHeader.tsx`; scoped reference articles: `src/content/blog-reference/blog-shared.css`, `src/content/blog-reference/blogs-inner-complex.css`.
- Contact page/form: `src/components/contact/ContactPage.tsx`, `src/components/contact/FreeAuditForm.tsx`.
- Admin shell: `src/admin/AdminLayout.tsx` and `src/index.css` admin selectors.
- Particle field: `src/components/effects/ImpactParticleField.tsx`, `src/components/effects/particle-field/settings.ts`.

