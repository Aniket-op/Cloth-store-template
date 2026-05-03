/**
 * ─────────────────────────────────────────────────────────────────────────────
 * THEME CONFIGURATION — Change colors and fonts here to rebrand.
 * ─────────────────────────────────────────────────────────────────────────────
 * These values map to CSS custom properties defined in index.css.
 * Most color values use HSL format for easy manipulation.
 *
 * HOW TO REBRAND IN < 5 MINUTES:
 *   1. Change `accentHsl`  → your brand's primary accent color (HSL)
 *   2. Change `navbarBg`   → your navbar background color
 *   3. Change `footerBg`   → your footer background color
 *   4. Change fonts in tailwind.config.ts (fontFamily section)
 * ─────────────────────────────────────────────────────────────────────────────
 */

export const THEME = {
  /**
   * Primary accent color (HSL, no "hsl()" wrapper needed).
   * Used for: underline accents, CTA borders, gold highlights.
   * Default: warm gold  →  hsl(38, 60%, 50%)
   * Examples:
   *   Blue brand:   "210 80% 50%"
   *   Green brand:  "142 70% 40%"
   *   Purple brand: "270 70% 55%"
   */
  accentHsl: "38 60% 50%",

  /**
   * Navbar & Footer background.
   * Default: warm parchment  →  #f7eac3
   */
  navbarBg: "#f7eac3",
  footerBg: "#f7eac3",

  /**
   * Associates / partner strip background.
   * Default: off-white  →  #FAF9F6
   */
  associatesBg: "#FAF9F6",
} as const;
