import {
  Camera,
  CheckCircle2,
  MapPin,
  ReceiptText,
  ShieldCheck,
  Store,
  Video,
} from 'lucide-react';
import { VIDEO_PROOF_STEPS, WHATSAPP_BOOK_URL } from '../constants/brand';

const PROOF_ICONS = [Video, Store, ReceiptText, MapPin, CheckCircle2] as const;

export function VideoProofSection() {
  return (
    <section
      id="video-proof"
      className="relative overflow-hidden bg-[#F8FAFC] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="text-[13px] font-semibold text-[#FF6A00]">
              Accountability Standard
            </p>
            <h2 className="font-display mt-2 text-balance text-[clamp(1.75rem,3vw,2.5rem)] font-bold leading-[1.15] tracking-[-0.025em] text-[#1A2B3C]">
              Our 5-Step Video Proof System
            </h2>
            <p className="mt-3 text-[16px] leading-[1.6] text-[#526577]">
              Every errand is documented from start to finish directly inside your WhatsApp chat so
              you never have to guess where your money went.
            </p>
          </div>

          <div className="inline-flex items-center gap-2.5 text-[14px] font-semibold text-[#1A2B3C] shrink-0">
            <Camera className="h-5 w-5 text-[#0096E8] shrink-0" aria-hidden="true" />
            <span>Sent live to your WhatsApp</span>
          </div>
        </div>

        {/* 5-step grid: alternating blue and orange standout cards */}
        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5 lg:gap-4">
          {VIDEO_PROOF_STEPS.map((item, idx) => {
            const Icon = PROOF_ICONS[idx];
            const isBlue = item.tone === 'blue';

            return (
              <article
                key={item.step}
                className={`group flex flex-col justify-between overflow-hidden rounded-2xl p-6 text-white shadow-[0_14px_30px_-14px_rgba(26,43,60,0.28)] transition-transform duration-200 hover:-translate-y-0.5 ${
                  isBlue
                    ? 'bg-gradient-to-br from-[#0A9BF0] via-[#0086D6] to-[#006EB3]'
                    : 'bg-gradient-to-br from-[#FF7A00] via-[#F05D00] to-[#D14900]'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-display text-[12px] font-bold tracking-[0.04em] text-white/90 tabular-nums">
                      Step {item.step} of 5
                    </span>
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/18 text-white">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                  </div>

                  <h3 className="font-display mt-5 text-[17px] font-bold leading-[1.3] text-white">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-[14px] leading-[1.58] text-white/92">
                    {item.detail}
                  </p>
                </div>

                <p className="mt-6 border-t border-white/22 pt-3 text-[12px] font-medium text-white/90">
                  {item.proofType}
                </p>
              </article>
            );
          })}
        </div>

        {/* Bold anchor promise */}
        <div className="mt-8 overflow-hidden rounded-2xl bg-[#1A2B3C] px-6 py-7 text-white sm:px-10 sm:py-8">
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
            <div className="flex items-start gap-4">
              <div className="verands-orange-gradient flex h-12 w-12 shrink-0 items-center justify-center rounded-xl text-white shadow-sm">
                <ShieldCheck className="h-6 w-6" aria-hidden="true" />
              </div>
              <div>
                <p className="font-display text-balance text-[clamp(1.35rem,2.5vw,1.9rem)] font-extrabold leading-[1.18] tracking-[-0.02em] text-white">
                  No Video, No Payment. No Exception.
                </p>
                <p className="mt-1.5 text-[14.5px] leading-[1.55] text-slate-300">
                  Your funds stay protected by verifiable video documentation at every stage of
                  the errand.
                </p>
              </div>
            </div>

            <a
              href={WHATSAPP_BOOK_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 items-center justify-center whitespace-nowrap rounded-xl bg-[#0A9BF0] px-6 text-[14.5px] font-semibold text-white transition-colors duration-150 hover:bg-[#0096E8] shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#1A2B3C]"
            >
              Book With Video Proof
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
