import { WHY_VERANDS_ITEMS } from '../constants/brand';

export function WhyVerands() {
  return (
    <section id="why-verands" className="bg-white py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-4">
            <p className="text-[13px] font-semibold text-[#FF6A00]">Why VERANDS</p>
            <h2 className="font-display mt-2 text-balance text-[clamp(1.75rem,3vw,2.35rem)] font-bold leading-[1.16] tracking-[-0.025em] text-[#1A2B3C]">
              Built for Trust, Speed, and Local Knowledge
            </h2>
            <p className="mt-3 text-[15.5px] leading-[1.65] text-[#526577]">
              We combine daily Ikorodu route coverage with clear financial tracking and verified
              people on the ground.
            </p>
          </div>

          <div className="lg:col-span-8">
            <div className="divide-y divide-slate-200 border-t border-b border-slate-200">
              {WHY_VERANDS_ITEMS.map((item, idx) => (
                <div
                  key={item.index}
                  className="grid grid-cols-1 gap-2 py-5 sm:grid-cols-12 sm:items-baseline sm:gap-6 sm:py-6"
                >
                  <span
                    className={`font-display text-[13px] font-bold tabular-nums sm:col-span-1 ${
                      idx % 2 === 1 ? 'text-[#FF6A00]' : 'text-[#0096E8]'
                    }`}
                  >
                    {item.index}
                  </span>
                  <h3 className="font-display text-[18px] font-bold text-[#1A2B3C] sm:col-span-4">
                    {item.title}
                  </h3>
                  <p className="text-[15px] leading-[1.6] text-[#526577] sm:col-span-7">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
