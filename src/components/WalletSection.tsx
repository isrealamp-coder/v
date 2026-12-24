import { useMemo, useState } from 'react';
import { AlertCircle, CheckCircle2, MessageCircle, Wallet } from 'lucide-react';
import { WHATSAPP_BOOK_URL } from '../constants/brand';

const PRESET_DEPOSITS = [20000, 50000, 100000, 200000] as const;

function formatNaira(value: number): string {
  return new Intl.NumberFormat('en-NG', {
    style: 'currency',
    currency: 'NGN',
    maximumFractionDigits: 0,
  }).format(value);
}

export function WalletSection() {
  const [walletInput, setWalletInput] = useState('50000');
  const [errandCostInput, setErrandCostInput] = useState('18500');

  const calculation = useMemo(() => {
    const walletAmount = Math.max(0, Number(walletInput.replace(/[^0-9.]/g, '')) || 0);
    const errandCost = Math.max(0, Number(errandCostInput.replace(/[^0-9.]/g, '')) || 0);
    const remaining = walletAmount - errandCost;
    const isShortfall = remaining < 0;
    const usedPercent =
      walletAmount > 0 ? Math.min(100, Math.round((errandCost / walletAmount) * 100)) : 0;

    return {
      walletAmount,
      errandCost,
      remaining,
      isShortfall,
      usedPercent,
    };
  }, [walletInput, errandCostInput]);

  return (
    <section id="wallet" className="bg-[#F8FAFC] py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Explanation column */}
          <div className="lg:col-span-6">
            <p className="text-[13px] font-semibold text-[#0096E8]">
              VERANDS Wallet System
            </p>
            <h2 className="font-display mt-2 text-balance text-[clamp(1.75rem,3vw,2.4rem)] font-bold leading-[1.16] tracking-[-0.025em] text-[#1A2B3C]">
              Fund Once. Track Every Naira.
            </h2>
            <p className="mt-4 text-[16px] leading-[1.68] text-[#4A5D70]">
              Fund your wallet once. We deduct per errand and send you your balance after every
              errand. No need to transfer every time. Full transparency.
            </p>

            <dl className="mt-8 space-y-4 border-t border-slate-200 pt-6">
              <div className="flex items-start justify-between gap-4">
                <dt className="font-display text-[15px] font-semibold text-[#1A2B3C]">
                  Single Deposit Convenience
                </dt>
                <dd className="text-right text-[14px] text-[#5B6E80]">
                  Skip repeated bank transfers
                </dd>
              </div>
              <div className="flex items-start justify-between gap-4 border-t border-slate-200/80 pt-4">
                <dt className="font-display text-[15px] font-semibold text-[#1A2B3C]">
                  Receipt-Backed Deductions
                </dt>
                <dd className="text-right text-[14px] text-[#5B6E80]">
                  Matched to video &amp; photo proof
                </dd>
              </div>
              <div className="flex items-start justify-between gap-4 border-t border-slate-200/80 pt-4">
                <dt className="font-display text-[15px] font-semibold text-[#1A2B3C]">
                  Instant Balance Summary
                </dt>
                <dd className="text-right text-[14px] text-[#5B6E80]">
                  Sent on WhatsApp after every task
                </dd>
              </div>
            </dl>

            <div className="mt-8">
              <a
                href={WHATSAPP_BOOK_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-12 items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-[#0A9BF0] px-6 text-[14.5px] font-semibold text-white transition-colors duration-150 hover:bg-[#0096E8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0A9BF0] focus-visible:ring-offset-2"
              >
                <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Set Up Your Wallet on WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Interactive Wallet Calculator */}
          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_14px_34px_-16px_rgba(26,43,60,0.16)]">
              <div className="verands-blue-gradient flex items-center justify-between px-6 py-5 text-white sm:px-7">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/18">
                    <Wallet className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="font-display text-[17px] font-bold leading-tight">
                      Wallet Balance Calculator
                    </h3>
                    <p className="text-[12.5px] text-white/85">
                      Preview your remaining balance in seconds
                    </p>
                  </div>
                </div>
              </div>

              <div className="p-6 sm:p-7">
                <div>
                  <label
                    htmlFor="wallet-amount"
                    className="block text-[13.5px] font-semibold text-[#1A2B3C]"
                  >
                    Wallet Amount (₦)
                  </label>
                  <div className="relative mt-2">
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 font-display text-[16px] font-bold text-[#64748B]"
                    >
                      ₦
                    </span>
                    <input
                      id="wallet-amount"
                      type="number"
                      min="0"
                      step="500"
                      inputMode="numeric"
                      value={walletInput}
                      onChange={(e) => setWalletInput(e.target.value)}
                      placeholder="50000"
                      className="h-12 w-full rounded-xl border border-slate-200 bg-[#F8FAFC] pl-9 pr-4 text-[16px] font-semibold text-[#1A2B3C] tabular-nums transition-colors focus:border-[#0A9BF0] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0A9BF0]/20"
                    />
                  </div>

                  {/* Preset quick selection buttons */}
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {PRESET_DEPOSITS.map((preset) => {
                      const active = Number(walletInput) === preset;
                      return (
                        <button
                          key={preset}
                          type="button"
                          onClick={() => setWalletInput(String(preset))}
                          className={`rounded-lg px-3 py-1.5 text-[12.5px] font-semibold tabular-nums transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0A9BF0] ${
                            active
                              ? 'bg-[#0A9BF0] text-white'
                              : 'bg-slate-100 text-[#45586A] hover:bg-slate-200'
                          }`}
                        >
                          {formatNaira(preset)}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="mt-5">
                  <label
                    htmlFor="errand-cost"
                    className="block text-[13.5px] font-semibold text-[#1A2B3C]"
                  >
                    Estimated Errand Cost (₦)
                  </label>
                  <div className="relative mt-2">
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 font-display text-[16px] font-bold text-[#64748B]"
                    >
                      ₦
                    </span>
                    <input
                      id="errand-cost"
                      type="number"
                      min="0"
                      step="500"
                      inputMode="numeric"
                      value={errandCostInput}
                      onChange={(e) => setErrandCostInput(e.target.value)}
                      placeholder="18500"
                      className="h-12 w-full rounded-xl border border-slate-200 bg-[#F8FAFC] pl-9 pr-4 text-[16px] font-semibold text-[#1A2B3C] tabular-nums transition-colors focus:border-[#0A9BF0] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0A9BF0]/20"
                    />
                  </div>
                </div>

                {/* Result summary */}
                <div
                  className={`mt-6 rounded-xl p-5 ${
                    calculation.isShortfall ? 'bg-[#FFF5EC]' : 'bg-[#F0F8FF]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 text-[13px] font-medium text-[#526577]">
                    <span>
                      {calculation.isShortfall ? 'Additional Top-Up Needed' : 'Remaining Balance'}
                    </span>
                    <span className="inline-flex items-center gap-1.5 font-semibold">
                      {calculation.isShortfall ? (
                        <>
                          <AlertCircle className="h-4 w-4 text-[#D14900]" aria-hidden="true" />
                          <span className="text-[#C44400]">Insufficient Balance</span>
                        </>
                      ) : (
                        <>
                          <CheckCircle2 className="h-4 w-4 text-[#0077C2]" aria-hidden="true" />
                          <span className="text-[#0077C2]">Ready for Dispatch</span>
                        </>
                      )}
                    </span>
                  </div>

                  <p
                    className={`font-display mt-2 text-[clamp(1.75rem,3vw,2.25rem)] font-extrabold leading-none tabular-nums ${
                      calculation.isShortfall ? 'text-[#C44400]' : 'text-[#1A2B3C]'
                    }`}
                  >
                    {formatNaira(Math.abs(calculation.remaining))}
                  </p>

                  {/* Usage progress bar */}
                  <div className="mt-4 h-2 w-full overflow-hidden rounded-full bg-white">
                    <div
                      className={`h-full transition-[width] duration-200 ${
                        calculation.isShortfall ? 'bg-[#FF6A00]' : 'bg-[#0A9BF0]'
                      }`}
                      style={{ width: `${calculation.usedPercent}%` }}
                    />
                  </div>

                  <div className="mt-2.5 flex items-center justify-between text-[12px] text-[#5B6E80] tabular-nums">
                    <span>Wallet: {formatNaira(calculation.walletAmount)}</span>
                    <span>Errand: {formatNaira(calculation.errandCost)}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
