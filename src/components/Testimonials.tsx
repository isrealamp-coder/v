import { Star } from 'lucide-react';
import { TESTIMONIALS } from '../constants/brand';

export function Testimonials() {
  return (
    <section id="testimonials" className="bg-[#F8FAFC] py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-[13px] font-semibold text-[#0096E8]">Customer Feedback</p>
          <h2 className="font-display mt-2 text-balance text-[clamp(1.75rem,3vw,2.4rem)] font-bold leading-[1.16] tracking-[-0.025em] text-[#1A2B3C]">
            Trusted by Traders, Professionals, and Families Abroad
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {TESTIMONIALS.map((item) => (
            <figure
              key={item.id}
              className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-[0_8px_24px_-14px_rgba(26,43,60,0.12)] sm:p-7"
            >
              <div>
                <div className="flex items-center gap-0.5 text-[#FF8A00]" aria-label="5 out of 5 stars">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star
                      key={star}
                      className="h-4 w-4 fill-current"
                      aria-hidden="true"
                    />
                  ))}
                </div>

                <blockquote className="mt-4 text-[15px] leading-[1.68] text-[#324455]">
                  &ldquo;{item.quote}&rdquo;
                </blockquote>
              </div>

              <figcaption className="mt-6 border-t border-slate-100 pt-4">
                <p className="font-display text-[15px] font-bold text-[#1A2B3C]">{item.name}</p>
                <p className="mt-0.5 text-[13px] text-[#5B6E80]">
                  {item.role} · {item.location}
                </p>
                <p className="mt-2 text-[12.5px] font-semibold text-[#0096E8]">
                  {item.serviceUsed} · {item.outcome}
                </p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
