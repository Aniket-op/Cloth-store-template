/**
 * ─────────────────────────────────────────────────────────────────────────────
 * APP CONFIGURATION — Customize this file to rebrand the template.
 * ─────────────────────────────────────────────────────────────────────────────
 * All user-facing strings, contact details, social links, and navigation
 * labels live here. This is the single source of truth for branding.
 *
 * For environment-specific overrides, see .env.example
 * ─────────────────────────────────────────────────────────────────────────────
 */

export const APP_CONFIG = {
  // ── Brand Identity ────────────────────────────────────────────────────────
  /** Store name shown in the navbar, browser tab, and footer */
  name: import.meta.env.VITE_APP_NAME || "Your Store",

  /** Short tagline shown in footer and meta description */
  tagline: import.meta.env.VITE_APP_TAGLINE || "Premium Fashion Label",

  /** Used in the footer copyright line */
  companyLegalName: "Your Company Name",

  /** Year the company was founded (used in footer) */
  foundedYear: "[Year]",

  // ── Contact Details ────────────────────────────────────────────────────────
  contact: {
    email: "contact@yourstore.com",
    /** List of phone numbers to display in footer */
    phones: ["(+1) 555-000-0001", "(+1) 555-000-0002"],
    /** Full address shown in footer and contact/map page */
    address: "123 Fashion Street, Your City, State 00000",
  },

  // ── Social Links ───────────────────────────────────────────────────────────
  social: {
    linkedin: "#",
    facebook: "#",
    instagram: "#",
  },

  // ── Hero Section ───────────────────────────────────────────────────────────
  hero: {
    /** Primary headline (line 1) */
    headline: "Driven by Quality,",
    /** Primary headline (line 2) */
    subheadline: "Defined by Precision",
  },

  // ── About / Who We Are ────────────────────────────────────────────────────
  about: {
    /** Short description shown in the "Who We Are" homepage section */
    brandDescription:
      "Your Store is a premium fashion label built on decades of precision craftsmanship and an unwavering commitment to quality.",
    /** Second paragraph */
    brandParagraph2:
      "From concept to closet, we design clothing that tells a story — where tradition meets the modern silhouette. Every piece reflects the care of skilled artisans and the vision of a brand that always puts quality first.",
    /** Third paragraph */
    brandParagraph3:
      "We cater to men, women, and children — offering timeless cuts, premium fabrics, and seasonal collections that define contemporary fashion.",
  },

  // ── Associates / Partners ─────────────────────────────────────────────────
  associates: {
    sectionLabel: "Trusted Partners",
    sectionTitle: "Our Associates",
    description:
      "We partner with brands that value quality, consistency, and growth. We go beyond manufacturing — we become an extension of your brand.",
    /** Number of placeholder associate logo slots */
    count: 6,
  },

  // ── Product Categories (Nav / Footer / Homepage) ──────────────────────────
  categories: ["Men", "Women", "Kids"],
} as const;
