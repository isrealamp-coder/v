import { HOW_IT_WORKS_STEPS } from '../constants/brand';

export function HowItWorks() {
  return (
    <section id="how-it-works" className="bg-white py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-[13px] font-semibold text-[#0096E8]">Simple 3-Step Process</p>
          <h2 className="font-display mt-2 text-balance text-[clamp(1.75rem,3vw,2.4rem)] font-bold leading-[1.16] tracking-[-0.025em] text-[#1A2B3C]">
            How It Works
          </h2>
          <p className="mt-3 text-[16px] leading-[1.6] text-[#526577]">
            From sending your list to final handover, every task follows a clear process built for
            accountability.
          </p>
        </div>

        <ol className="mt-10 grid grid-cols-1 gap-8 md:mt-12 md:grid-cols-3 md:gap-10">
          {HOW_IT_WORKS_STEPS.map((step, index) => (
            <li
              key={step.number}
              className="relative flex flex-col border-t-2 pt-6"
              style={{
                borderTopColor: index === 1 ? '#FF7A00' : '#0A9BF0',
              }}
            >
              <span
                className={`font-display text-[13px] font-bold tracking-[0.04em] tabular-nums ${
                  index === 1 ? 'text-[#FF6A00]' : 'text-[#0096E8]'
                }`}
              >
                Step {step.number}
              </span>
              <h3 className="font-display mt-2.5 text-[20px] font-bold leading-[1.28] text-[#1A2B3C]">
                {step.title}
              </h3>
              <p className="mt-2.5 text-[15px] leading-[1.65] text-[#526577]">
                {step.description}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
