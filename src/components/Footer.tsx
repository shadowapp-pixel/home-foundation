import Link from "next/link";
import { Mail } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[#1D3557] text-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:items-center">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-white overflow-hidden flex items-center justify-center flex-shrink-0">
                <img src="/mhp-icon.png" alt="Monarch Housing Partners" className="w-full h-full object-contain" />
              </div>
              <div>
                <div className="font-bold text-base" style={{ fontFamily: "var(--font-playfair)" }}>
                  Monarch Housing Partners
                </div>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-[#C8A96B] text-xs font-semibold tracking-widest uppercase mb-2">
              Quick Links
            </h4>
            <ul className="flex flex-wrap gap-x-6 gap-y-3">
              {[
                { href: "/about", label: "About Us" },
                { href: "/programs", label: "Our Programs" },
                { href: "/leadership", label: "Leadership" },
                { href: "/contact", label: "Contact" },
                { href: "/privacy", label: "Privacy Policy" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-white/70 hover:text-[#C8A96B] text-sm transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-[#C8A96B] text-xs font-semibold tracking-widest uppercase mb-2">
              Contact Us
            </h4>
            <ul className="space-y-4">
              <li className="flex items-center gap-3 text-sm text-white/70">
                <Mail size={16} className="text-[#C8A96B] flex-shrink-0" />
                <a href="mailto:info@monarchhp.org" className="hover:text-[#C8A96B] transition-colors">
                  info@monarchhp.org
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-6 pt-4 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/40">
          <span>© {new Date().getFullYear()} Monarch Housing Partners. All rights reserved.</span>
          <span className="text-[#C8A96B]/60">Monarch Housing Partners is a registered nonprofit corporation in the State of Maryland and a tax-exempt 501(c)(3) organization. Donations are tax-deductible to the extent allowed by law. EIN: 42-4119681</span>
        </div>
      </div>
    </footer>
  );
}
