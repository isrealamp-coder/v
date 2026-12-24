import {
  ArrowDown,
  MapPin,
  MessageCircle,
  ShieldCheck,
  Video,
  Wallet,
} from 'lucide-react';
import {
  BRAND_IMAGES,
  TRUST_HIGHLIGHTS,
  WHATSAPP_BOOK_URL,
} from '../constants/brand';
import { ImageWithFallback } from './ImageWithFallback';

const TRUST_ICONS = [ShieldCheck, Video, MapPin, Wallet] as const;

export function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden bg-gradient-to-b from-[#F5FAFF] via-white to-white pt-10 pb-12 sm:pt-14 sm:pb-16 lg:pt-16 lg:pb-20"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left column: Clear value proposition & single dominant CTA */}
          <div className="flex flex-col justify-center lg:col-span-6">
            <p className="mb-4 text-[13px] font-semibold tracking-[0.02em] text-[#0096E8]">
              Ikorodu, Lagos · On Demand Errand Services
            </p>

            <h1 className="font-display text-balance text-[clamp(2.25rem,4.5vw,3.65rem)] font-extrabold leading-[1.08] tracking-[-0.03em] text-[#1A2B3C]">
              Send Us Your List.{' '}
              <span className="text-[#0A9BF0]">We Handle</span>{' '}
              <span className="verands-orange-text">The Rest.</span>
            </h1>

            <p className="mt-5 max-w-[54ch] text-[16px] leading-[1.68] text-[#45586A] sm:text-[17px]">
              VERANDS is Ikorodu&apos;s trusted on-demand errand service for traders, busy
              professionals, families, and organizations. Market runs, gas refill, document
              collection, and deliveries — completed with video proof and live updates.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href={WHATSAPP_BOOK_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-13 items-center justify-center gap-2.5 whitespace-nowrap rounded-xl bg-[#0A9BF0] px-7 text-[15px] font-semibold text-white shadow-[0_10px_24px_-8px_rgba(10,155,240,0.48)] transition-[background-color,transform] duration-150 hover:bg-[#0096E8] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0A9BF0] focus-visible:ring-offset-2"
              >
                <MessageCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
                <span>Book An Errand on WhatsApp</span>
              </a>

              <a
                href="#how-it-works"
                className="inline-flex h-13 items-center justify-center gap-2 whitespace-nowrap rounded-xl border border-slate-200 bg-white px-6 text-[15px] font-semibold text-[#1A2B3C] transition-colors duration-150 hover:border-[#0A9BF0]/40 hover:bg-[#F8FAFC] hover:text-[#0096E8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0A9BF0]"
              >
                <span>See How It Works</span>
                <ArrowDown className="h-4 w-4 shrink-0" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Right column: Crisp 3-photo asymmetric editorial collage */}
          <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:col-span-6 lg:min-h-[430px]">
            <figure className="col-span-2 overflow-hidden rounded-2xl bg-[#F8FAFC] shadow-[0_12px_32px_-12px_rgba(26,43,60,0.16)] sm:h-[270px] lg:h-[280px] relative">
              <ImageWithFallback
                src={BRAND_IMAGES.market}
                alt="VERANDS shopper recording video proof of fresh produce in a Lagos market"
                className="h-full w-full aspect-[16/10] sm:aspect-auto"
                objectPosition="object-[50%_28%]"
                fallbackLabel="Market Shopping & Video Proof"
                loading="eager"
              />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#1A2B3C]/80 via-[#1A2B3C]/30 to-transparent px-4 pb-3.5 pt-10">
                <figcaption className="text-[13px] font-medium text-white">
                  Market Shopping &amp; Shop Assistance · Live Video Confirmation
                </figcaption>
              </div>
            </figure>

            <figure className="overflow-hidden rounded-2xl bg-[#F8FAFC] shadow-[0_10px_28px_-12px_rgba(26,43,60,0.14)] h-[145px] sm:h-[168px] relative">
              <ImageWithFallback
                src={BRAND_IMAGES.documents}
                alt="Pickup and delivery of sealed office documents at reception"
                className="h-full w-full"
                objectPosition="object-center"
                fallbackLabel="Pickup & Delivery"
                loading="eager"
              />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#1A2B3C]/82 via-[#1A2B3C]/28 to-transparent px-3.5 pb-2.5 pt-8">
                <figcaption className="text-[12px] font-medium text-white">
                  Pickup &amp; Delivery
                </figcaption>
              </div>
            </figure>

            <figure className="overflow-hidden rounded-2xl bg-[#F8FAFC] shadow-[0_10px_28px_-12px_rgba(26,43,60,0.14)] h-[145px] sm:h-[168px] relative">
              <ImageWithFallback
                src={BRAND_IMAGES.bulk}
                alt="Traders bulk cartons and wholesale restock delivery loading"
                className="h-full w-full"
                objectPosition="object-[48%_40%]"
                fallbackLabel="Errands & Trader Restocks"
                loading="eager"
              />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#1A2B3C]/82 via-[#1A2B3C]/28 to-transparent px-3.5 pb-2.5 pt-8">
                <figcaption className="text-[12px] font-medium text-white">
                  Trader Bulk Errands
                </figcaption>
              </div>
            </figure>
          </div>
        </div>

        {/* Full-width unboxed trust highlight row below hero split */}
        <div className="mt-10 grid grid-cols-2 gap-x-6 gap-y-5 border-t border-slate-200 pt-7 sm:mt-12 md:grid-cols-4">
          {TRUST_HIGHLIGHTS.map((item, idx) => {
            const Icon = TRUST_ICONS[idx];
            const isOrange = idx % 2 === 1;
            return (
              <div key={item.label} className="flex items-start gap-3">
                <div
                  className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${
                    isOrange
                      ? 'bg-[#FFF3E6] text-[#FF6A00]'
                      : 'bg-[#EAF6FE] text-[#0096E8]'
                  }`}
                >
                  <Icon className="h-[18px] w-[18px]" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <p className="font-display text-[14px] font-semibold leading-tight text-[#1A2B3C]">
                    {item.label}
                  </p>
                  <p className="mt-0.5 text-[12.5px] text-[#5B6E80]">{item.detail}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
