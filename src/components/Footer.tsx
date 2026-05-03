import { Linkedin, Facebook, Instagram, MapPin, Mail, Phone } from "lucide-react";
import { Link } from "react-router-dom";
import logoUrl from "@/assets/logos/logo.png";
import { APP_CONFIG } from "@/config/app.config";

// ── Footer navigation — add/remove links freely ───────────────────────────────
const companyLinks = [
  { label: "About Us",       to: "/about" },
  { label: "Our Services",   to: "/services" },
  { label: "Privacy Policy", to: "/privacy" },
  { label: "Terms of Use",   to: "/terms" },
  { label: "FAQ",            to: "/faq" },
];

const platformLinks = APP_CONFIG.categories.map((cat) => ({
  label: cat,
  to: `/category/${cat.toLowerCase()}`,
}));

const Footer = () => {
  return (
    <footer className="force-light w-full bg-[#f7eac3] text-zinc-800 font-sans">
      {/* Decorative gold accent line */}
      <div className="h-[3px] bg-gradient-to-r from-transparent via-[hsl(38,60%,50%)] to-transparent" />

      <div className="px-2 sm:px-4 lg:px-8 pt-4 sm:pt-6 lg:pt-8 pb-4">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row justify-between gap-10 lg:gap-8 mb-4 sm:mb-4">

          {/* Brand & Info Column */}
          <div className="flex flex-col gap-5 lg:w-1/4">
            <Link to="/" className="inline-flex items-center gap-3">
              <img
                src={logoUrl}
                alt={`${APP_CONFIG.name} Logo`}
                className="h-[57px] w-[57px] rounded-sm mix-blend-multiply"
              />
              <p className="font-heading text-xl font-bold text-zinc-900 tracking-wide">
                {APP_CONFIG.name.toUpperCase()}
              </p>
            </Link>
            <div className="space-y-1">
              <p className="text-[13px] text-zinc-800 leading-relaxed font-medium">
                {APP_CONFIG.tagline}.<br />
                {APP_CONFIG.companyLegalName} — {APP_CONFIG.foundedYear}.
              </p>
            </div>
            {/* Social Icons */}
            <div className="flex gap-3 mt-2">
              <a
                href={APP_CONFIG.social.linkedin}
                aria-label="LinkedIn"
                className="flex items-center bg-[#f7eac3] justify-center w-9 h-9 rounded-md bg-zinc-200/60 border border-zinc-300/40"
              >
                <Linkedin size={16} />
              </a>
              <a
                href={APP_CONFIG.social.facebook}
                aria-label="Facebook"
                className="flex items-center bg-[#f7eac3] justify-center w-9 h-9 rounded-md bg-zinc-200/60 border border-zinc-300/40"
              >
                <Facebook size={16} />
              </a>
              <a
                href={APP_CONFIG.social.instagram}
                aria-label="Instagram"
                className="flex items-center bg-[#f7eac3] justify-center w-9 h-9 rounded-md bg-zinc-200/60 border border-zinc-300/40"
              >
                <Instagram size={16} />
              </a>
            </div>
          </div>

          {/* Links Columns */}
          <div className="flex flex-col md:flex-row gap-12 lg:gap-24 lg:w-3/4 lg:justify-end">

            {/* Platform */}
            <div className="flex flex-col gap-5 min-w-[140px]">
              <h3 className="text-zinc-900 font-heading font-semibold text-[14px] uppercase tracking-[0.1em]">
                Platform
              </h3>
              <div className="h-[2px] w-8 bg-[hsl(38,60%,50%)]/60" />
              <ul className="space-y-3.5">
                {platformLinks.map((item) => (
                  <li key={item.label}>
                    <Link
                      to={item.to}
                      className="flex items-center text-[13px] font-medium text-zinc-800 hover:text-zinc-900 transition-colors group"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-zinc-600 mr-3 flex-shrink-0 group-hover:bg-[hsl(38,60%,50%)] transition-colors" />
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Company */}
            <div className="flex flex-col gap-5 min-w-[140px]">
              <h3 className="text-zinc-900 font-heading font-semibold text-[14px] uppercase tracking-[0.1em]">
                Company
              </h3>
              <div className="h-[2px] w-8 bg-[hsl(38,60%,50%)]/60" />
              <ul className="space-y-3.5">
                {companyLinks.map((item) => (
                  <li key={item.label}>
                    <Link
                      to={item.to}
                      className="flex items-center text-[13px] font-medium text-zinc-800 hover:text-zinc-900 transition-colors group"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-zinc-600 mr-3 flex-shrink-0 group-hover:bg-[hsl(38,60%,50%)] transition-colors" />
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact */}
            <div className="flex flex-col gap-5 min-w-[200px]">
              <h3 className="text-zinc-900 font-heading font-semibold text-[14px] uppercase tracking-[0.1em]">
                Contact
              </h3>
              <div className="h-[2px] w-8 bg-[hsl(38,60%,50%)]/60" />
              <ul className="space-y-3.5 text-[13px] font-medium text-zinc-800">
                <li>
                  <a
                    href={`mailto:${APP_CONFIG.contact.email}`}
                    className="flex items-center hover:text-zinc-900 transition-colors lowercase"
                  >
                    <Mail size={15} className="text-zinc-700 mr-3 flex-shrink-0" />
                    {APP_CONFIG.contact.email}
                  </a>
                </li>
                <li>
                  <div className="flex items-start">
                    <Phone size={15} className="text-zinc-700 mr-3 flex-shrink-0 mt-0.5" />
                    <div className="flex flex-col gap-1">
                      {APP_CONFIG.contact.phones.map((phone) => (
                        <span key={phone}>{phone}</span>
                      ))}
                    </div>
                  </div>
                </li>
                <li className="pt-1">
                  <Link
                    to="/map"
                    className="flex items-start text-zinc-800 hover:text-zinc-900 transition-colors"
                  >
                    <MapPin size={15} className="text-zinc-700 mr-3 flex-shrink-0 mt-0.5" />
                    <span className="leading-relaxed">{APP_CONFIG.contact.address}</span>
                  </Link>
                </li>
              </ul>
            </div>

          </div>
        </div>

        <div className="max-w-7xl mx-auto border-t border-[hsl(38,60%,50%,0.6)] pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-[11px] text-zinc-700 font-bold">
            © {new Date().getFullYear()} {APP_CONFIG.companyLegalName}. All rights reserved.
          </p>
          <p className="text-[10px] text-zinc-700 tracking-wider uppercase font-bold">
            {APP_CONFIG.tagline}
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
