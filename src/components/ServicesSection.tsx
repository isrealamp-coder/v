import { ArrowUpRight, MessageCircle } from 'lucide-react';
import { SERVICES_LIST, WHATSAPP_BOOK_URL } from '../constants/brand';
import { ImageWithFallback } from './ImageWithFallback';

export function ServicesSection() {
  return (
    <section id="services" className="bg-white py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-[13px] font-semibold text-[#0096E8]">What We Handle</p>
          <h2 className="font-display mt-2 text-balance text-[clamp(1.75rem,3vw,2.4rem)] font-bold leading-[1.16] tracking-[-0.025em] text-[#1A2B3C]">
            Errand Services Built for Ikorodu
          </h2>
          <p className="mt-3 text-[16px] leading-[1.6] text-[#526577]">
            Every task is quoted clearly on WhatsApp based on your list, market distance, and load
            size — with no hidden fees.
          </p>
        </div>

        {/* Asymmetric Bento Grid: Featured Market Shopping spans 2 cols on desktop */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {SERVICES_LIST.map((service) => {
            const isFeatured = Boolean(service.featured);

            return (
              <article
                key={service.id}
                className={`group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_6px_22px_-12px_rgba(26,43,60,0.12)] transition-[transform,box-shadow,border-color] duration-200 hover:-translate-y-0.5 hover:border-[#0A9BF0]/40 hover:shadow-[0_14px_32px_-14px_rgba(10,155,240,0.18)] ${
                  isFeatured ? 'md:col-span-2 lg:col-span-2 lg:flex-row' : ''
                }`}
              >
                <div
                  className={`relative overflow-hidden bg-[#F8FAFC] shrink-0 ${
                    isFeatured
                      ? 'h-[240px] sm:h-[280px] lg:h-auto lg:w-[48%]'
                      : 'h-[210px] w-full'
                  }`}
                >
                  <ImageWithFallback
                    src={service.image}
                    alt={service.imageAlt}
                    objectPosition={service.objectPosition}
                    fallbackLabel={service.title}
                    className="h-full w-full transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>

                <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                  <div>
                    <div className="flex items-center gap-2 text-[12.5px] font-medium text-[#5B6E80]">
                      <span className="font-display font-bold text-[#FF6A00] tabular-nums">
                        {service.index}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{service.subtitle}</span>
                    </div>

                    <h3 className="font-display mt-2.5 text-[21px] font-bold leading-[1.24] text-[#1A2B3C]">
                      {service.title}
                    </h3>

                    <p className="mt-3 text-[15px] leading-[1.64] text-[#526577]">
                      {service.description}
                    </p>
                  </div>

                  <div className="mt-6 border-t border-slate-100 pt-5">
                    <p className="mb-3.5 text-[12.5px] font-medium text-[#64748B]">
                      {service.coverageNote}
                    </p>
                    <a
                      href={WHATSAPP_BOOK_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`inline-flex h-11 w-full items-center justify-center gap-2 whitespace-nowrap rounded-xl px-5 text-[14px] font-semibold transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0A9BF0] focus-visible:ring-offset-2 sm:w-auto ${
                        isFeatured
                          ? 'bg-[#0A9BF0] text-white hover:bg-[#0096E8]'
                          : 'bg-[#EAF6FE] text-[#0077C2] hover:bg-[#0A9BF0] hover:text-white'
                      }`}
                    >
                      <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>Get a Quote on WhatsApp</span>
                      <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
