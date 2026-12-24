import { useEffect, useState } from 'react';
import { Menu, MessageCircle, X } from 'lucide-react';
import { NAV_LINKS, WHATSAPP_BOOK_URL } from '../constants/brand';
import { VerandsLogo } from './VerandsLogo';

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-[background-color,box-shadow] duration-200 ${
        isScrolled
          ? 'bg-white/95 backdrop-blur-md shadow-[0_1px_0_0_rgba(26,43,60,0.08)]'
          : 'bg-white border-b border-slate-100'
      }`}
    >
      <div className="mx-auto flex h-[68px] max-w-[1200px] items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Single brand wordmark */}
        <a
          href="#top"
          aria-label="VERANDS Home"
          className="whitespace-nowrap shrink-0 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0A9BF0]"
        >
          <VerandsLogo size="sm" />
        </a>

        {/* Zone 2: Clean single-line navigation links */}
        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-7">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="whitespace-nowrap shrink-0 text-[14px] font-medium text-[#3A4D5E] transition-colors duration-150 hover:text-[#0096E8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0A9BF0] rounded-sm py-1"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single primary action */}
        <div className="flex items-center gap-2 shrink-0">
          <a
            href={WHATSAPP_BOOK_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-2 whitespace-nowrap shrink-0 rounded-xl bg-[#0A9BF0] px-5 py-2.5 text-[14px] font-semibold text-white transition-[background-color,transform] duration-150 hover:bg-[#0096E8] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0A9BF0] focus-visible:ring-offset-2"
          >
            <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Book Now</span>
          </a>

          <button
            type="button"
            onClick={() => setIsMenuOpen((prev) => !prev)}
            aria-expanded={isMenuOpen}
            aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-xl text-[#1A2B3C] transition-colors hover:bg-slate-100 md:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0A9BF0]"
          >
            {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {isMenuOpen && (
        <div className="border-t border-slate-100 bg-white px-4 pb-5 pt-3 shadow-lg md:hidden">
          <nav aria-label="Mobile navigation" className="flex flex-col space-y-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setIsMenuOpen(false)}
                className="flex h-11 items-center rounded-lg px-3 text-[15px] font-medium text-[#1A2B3C] hover:bg-[#F8FAFC] hover:text-[#0096E8]"
              >
                {link.label}
              </a>
            ))}
            <div className="pt-3">
              <a
                href={WHATSAPP_BOOK_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setIsMenuOpen(false)}
                className="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#0A9BF0] px-5 text-[15px] font-semibold text-white hover:bg-[#0096E8]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Book An Errand on WhatsApp</span>
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
