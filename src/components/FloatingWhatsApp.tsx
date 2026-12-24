import { MessageCircle } from 'lucide-react';
import { WHATSAPP_BOOK_URL } from '../constants/brand';

export function FloatingWhatsApp() {
  return (
    <a
      href={WHATSAPP_BOOK_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Book an errand with VERANDS on WhatsApp"
      className="fixed bottom-5 right-5 z-50 inline-flex h-12 items-center gap-2.5 rounded-full bg-[#0A9BF0] px-4 text-[14px] font-semibold text-white shadow-[0_12px_28px_-6px_rgba(0,119,194,0.55)] transition-[background-color,transform] duration-150 hover:bg-[#0096E8] hover:scale-[1.03] active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0A9BF0] focus-visible:ring-offset-2 sm:px-5"
    >
      <MessageCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
      <span className="hidden sm:inline whitespace-nowrap">Book on WhatsApp</span>
    </a>
  );
}
