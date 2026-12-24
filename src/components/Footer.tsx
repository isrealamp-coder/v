import { Instagram, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import {
  NAV_LINKS,
  WHATSAPP_BOOK_URL,
  WHATSAPP_NUMBER_DISPLAY,
} from '../constants/brand';
import { VerandsLogo } from './VerandsLogo';

export function Footer() {
  return (
    <footer className="bg-[#1A2B3C] text-slate-300">
      <div className="mx-auto max-w-[1200px] px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Brand block */}
          <div className="md:col-span-5">
            <a href="#top" aria-label="VERANDS Home" className="inline-block">
              <VerandsLogo variant="inverted" showTagline size="md" />
            </a>
            <p className="mt-4 max-w-sm text-[14.5px] leading-[1.65] text-slate-300">
              Trusted market runs, gas refills, document collection, bulk deliveries, and diaspora
              errands across Ikorodu, Lagos — backed by 5-step video proof.
            </p>
            <p className="font-display mt-5 text-[15px] font-bold text-[#FFB300]">
              &ldquo;We Run, You Rest.&rdquo;
            </p>
          </div>

          {/* Navigation */}
          <div className="md:col-span-3">
            <h2 className="font-display text-[14px] font-semibold text-white">Navigation</h2>
            <ul className="mt-4 space-y-2.5">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-[14px] text-slate-300 transition-colors hover:text-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="#booking"
                  className="text-[14px] text-slate-300 transition-colors hover:text-white"
                >
                  Book an Errand
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="md:col-span-4">
            <h2 className="font-display text-[14px] font-semibold text-white">Contact</h2>
            <ul className="mt-4 space-y-3 text-[14px]">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#0A9BF0]" aria-hidden="true" />
                <span>Ikorodu, Lagos, Nigeria</span>
              </li>
              <li>
                <a
                  href={WHATSAPP_BOOK_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 text-slate-200 transition-colors hover:text-white"
                >
                  <Phone className="h-4 w-4 shrink-0 text-[#0A9BF0]" aria-hidden="true" />
                  <span className="tabular-nums">{WHATSAPP_NUMBER_DISPLAY}</span>
                </a>
              </li>
              <li>
                <a
                  href={WHATSAPP_BOOK_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 text-slate-200 transition-colors hover:text-white"
                >
                  <MessageCircle className="h-4 w-4 shrink-0 text-[#FF8A00]" aria-hidden="true" />
                  <span>Book on WhatsApp</span>
                </a>
              </li>
              <li>
                <a
                  href="https://instagram.com/verandsng"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 text-slate-300 transition-colors hover:text-white"
                >
                  <Instagram className="h-4 w-4 shrink-0 text-[#FF8A00]" aria-hidden="true" />
                  <span>Instagram</span>
                </a>
              </li>
              <li>
                <a
                  href="mailto:hello@verands.ng"
                  className="inline-flex items-center gap-2.5 text-slate-300 transition-colors hover:text-white"
                >
                  <Mail className="h-4 w-4 shrink-0 text-[#0A9BF0]" aria-hidden="true" />
                  <span>hello@verands.ng</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-white/12 pt-6 text-[13px] text-slate-400 sm:flex-row sm:items-center">
          <p>Copyright 2026 VERANDS. All rights reserved.</p>
          <p>On Demand Errand Services · Ikorodu, Lagos</p>
        </div>
      </div>
    </footer>
  );
}
