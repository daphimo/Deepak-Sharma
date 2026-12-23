# Styling standards

- Use the installed Tailwind CSS v4 utilities first for new and changed component styling.
- Preserve exact current dimensions, colors, breakpoints, timing, and responsive behavior with arbitrary values when needed.
- Keep complete class strings statically detectable; use conditional selection between complete class strings.
- Keep custom CSS for keyframes, animated SVG and canvas compositions, CMS-rendered content, browser-specific behavior, and rules whose utility conversion cannot be verified without changing the result.
- Scope retained component styles to their component root and preserve reduced-motion behavior.
- Do not keep a classic declaration after its equivalent has been moved to utilities.
