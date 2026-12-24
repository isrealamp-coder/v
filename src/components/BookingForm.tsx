import { useMemo, useState, type FormEvent } from 'react';
import {
  Check,
  CheckCircle2,
  Copy,
  ExternalLink,
  MessageCircle,
  RotateCcw,
} from 'lucide-react';
import {
  ERRAND_TYPES,
  IKORODU_LOCATIONS,
  WHATSAPP_NUMBER_DISPLAY,
  WHATSAPP_NUMBER_RAW,
} from '../constants/brand';

interface BookingState {
  name: string;
  phone: string;
  location: string;
  errandType: string;
  itemsList: string;
  budget: string;
}

type FieldErrors = Partial<Record<keyof BookingState, string>>;

const INITIAL_FORM: BookingState = {
  name: '',
  phone: '',
  location: 'Agric',
  errandType: 'Market Shopping',
  itemsList: '',
  budget: '',
};

export function BookingForm() {
  const [form, setForm] = useState<BookingState>(INITIAL_FORM);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [submittedMessage, setSubmittedMessage] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const whatsappUrl = useMemo(() => {
    if (!submittedMessage) return '';
    return `https://wa.me/${WHATSAPP_NUMBER_RAW}?text=${encodeURIComponent(submittedMessage)}`;
  }, [submittedMessage]);

  function validate(values: BookingState): FieldErrors {
    const nextErrors: FieldErrors = {};

    if (!values.name.trim() || values.name.trim().length < 2) {
      nextErrors.name = 'Please enter your full name.';
    }

    const phoneDigits = values.phone.replace(/\D/g, '');
    if (phoneDigits.length < 10) {
      nextErrors.phone = 'Please enter a valid phone or WhatsApp number.';
    }

    if (!values.location) {
      nextErrors.location = 'Please select a location.';
    }

    if (!values.errandType) {
      nextErrors.errandType = 'Please select an errand type.';
    }

    if (!values.itemsList.trim() || values.itemsList.trim().length < 5) {
      nextErrors.itemsList = 'Please describe the items or task details.';
    }

    if (!values.budget.trim()) {
      nextErrors.budget = 'Please enter your estimated budget.';
    }

    return nextErrors;
  }

  function handleChange<K extends keyof BookingState>(key: K, value: BookingState[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) {
      setErrors((prev) => ({ ...prev, [key]: undefined }));
    }
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const validationErrors = validate(form);

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const composed = [
      'Hello VERANDS, I want to book an errand.',
      '',
      `Name: ${form.name.trim()}`,
      `Phone / WhatsApp: ${form.phone.trim()}`,
      `Location: ${form.location}`,
      `Errand Type: ${form.errandType}`,
      `List of Items / Details: ${form.itemsList.trim()}`,
      `Estimated Budget: ${form.budget.trim()}`,
    ].join('\n');

    setErrors({});
    setCopied(false);
    setSubmittedMessage(composed);
  }

  async function handleCopy() {
    if (!submittedMessage) return;
    try {
      await navigator.clipboard.writeText(submittedMessage);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  }

  return (
    <section id="booking" className="bg-white py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Intro column */}
          <div className="lg:col-span-5">
            <p className="text-[13px] font-semibold text-[#FF6A00]">Book an Errand</p>
            <h2 className="font-display mt-2 text-balance text-[clamp(1.75rem,3vw,2.4rem)] font-bold leading-[1.16] tracking-[-0.025em] text-[#1A2B3C]">
              Send Your Errand Details
            </h2>
            <p className="mt-4 text-[16px] leading-[1.68] text-[#526577]">
              Complete the quick form to prepare your formatted errand request for our WhatsApp
              dispatch desk at{' '}
              <span className="font-semibold text-[#1A2B3C] tabular-nums">
                {WHATSAPP_NUMBER_DISPLAY}
              </span>
              .
            </p>

            <div className="mt-8 space-y-5 border-t border-slate-200 pt-6">
              <div>
                <h3 className="font-display text-[15px] font-bold text-[#1A2B3C]">
                  Daily Market &amp; Dispatch Hours
                </h3>
                <p className="mt-1 text-[14.5px] leading-[1.6] text-[#5B6E80]">
                  Mile 12, Sabo, Agric, Ketu, and Ikorodu Garage covered daily with prompt rider
                  assignment.
                </p>
              </div>
              <div>
                <h3 className="font-display text-[15px] font-bold text-[#1A2B3C]">
                  Diaspora Requests Welcome
                </h3>
                <p className="mt-1 text-[14.5px] leading-[1.6] text-[#5B6E80]">
                  Enter your international WhatsApp number with country code and select
                  &ldquo;Diaspora Errand Service&rdquo;.
                </p>
              </div>
            </div>
          </div>

          {/* Form / Prepared WhatsApp Handoff card */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-6 shadow-[0_12px_32px_-16px_rgba(26,43,60,0.14)] sm:p-8">
              {submittedMessage ? (
                <div>
                  <div className="flex items-start gap-3">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#EAF6FE] text-[#0096E8]">
                      <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="font-display text-[20px] font-bold text-[#1A2B3C]">
                        Your Errand Request Is Ready
                      </h3>
                      <p className="mt-1 text-[14.5px] text-[#526577]">
                        Click the button below to send this pre-filled message directly to VERANDS
                        on WhatsApp.
                      </p>
                    </div>
                  </div>

                  <pre className="mt-6 whitespace-pre-wrap rounded-xl border border-slate-200 bg-white p-4 font-sans text-[14px] leading-[1.6] text-[#1A2B3C]">
                    {submittedMessage}
                  </pre>

                  <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-12 flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-[#0A9BF0] px-6 text-[15px] font-semibold text-white transition-colors duration-150 hover:bg-[#0096E8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0A9BF0] focus-visible:ring-offset-2"
                    >
                      <MessageCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
                      <span>Open in WhatsApp</span>
                      <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
                    </a>

                    <button
                      type="button"
                      onClick={handleCopy}
                      className="inline-flex h-12 items-center justify-center gap-2 whitespace-nowrap rounded-xl border border-slate-200 bg-white px-5 text-[14.5px] font-semibold text-[#1A2B3C] transition-colors hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0A9BF0]"
                    >
                      {copied ? (
                        <>
                          <Check className="h-4 w-4 text-[#0096E8]" aria-hidden="true" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-4 w-4" aria-hidden="true" />
                          <span>Copy Message</span>
                        </>
                      )}
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => setSubmittedMessage(null)}
                    className="mt-4 inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[#0096E8] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0A9BF0] rounded"
                  >
                    <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Edit errand details</span>
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="booking-name"
                        className="block text-[13.5px] font-semibold text-[#1A2B3C]"
                      >
                        Full Name
                      </label>
                      <input
                        id="booking-name"
                        type="text"
                        autoComplete="name"
                        value={form.name}
                        onChange={(e) => handleChange('name', e.target.value)}
                        placeholder="e.g. Adebayo Ogunleye"
                        aria-invalid={Boolean(errors.name)}
                        className="mt-1.5 h-12 w-full rounded-xl border border-slate-200 bg-white px-4 text-[15px] text-[#1A2B3C] placeholder:text-slate-400 focus:border-[#0A9BF0] focus:outline-none focus:ring-2 focus:ring-[#0A9BF0]/20"
                      />
                      {errors.name && (
                        <p className="mt-1.5 text-[12.5px] font-medium text-[#C44400]">
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="booking-phone"
                        className="block text-[13.5px] font-semibold text-[#1A2B3C]"
                      >
                        Phone / WhatsApp Number
                      </label>
                      <input
                        id="booking-phone"
                        type="tel"
                        autoComplete="tel"
                        value={form.phone}
                        onChange={(e) => handleChange('phone', e.target.value)}
                        placeholder="+234 800 000 0000"
                        aria-invalid={Boolean(errors.phone)}
                        className="mt-1.5 h-12 w-full rounded-xl border border-slate-200 bg-white px-4 text-[15px] text-[#1A2B3C] placeholder:text-slate-400 focus:border-[#0A9BF0] focus:outline-none focus:ring-2 focus:ring-[#0A9BF0]/20"
                      />
                      {errors.phone && (
                        <p className="mt-1.5 text-[12.5px] font-medium text-[#C44400]">
                          {errors.phone}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="booking-location"
                        className="block text-[13.5px] font-semibold text-[#1A2B3C]"
                      >
                        Location in Ikorodu
                      </label>
                      <select
                        id="booking-location"
                        value={form.location}
                        onChange={(e) => handleChange('location', e.target.value)}
                        className="mt-1.5 h-12 w-full rounded-xl border border-slate-200 bg-white px-4 text-[15px] text-[#1A2B3C] focus:border-[#0A9BF0] focus:outline-none focus:ring-2 focus:ring-[#0A9BF0]/20"
                      >
                        {IKORODU_LOCATIONS.map((loc) => (
                          <option key={loc} value={loc}>
                            {loc}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="booking-type"
                        className="block text-[13.5px] font-semibold text-[#1A2B3C]"
                      >
                        Errand Type
                      </label>
                      <select
                        id="booking-type"
                        value={form.errandType}
                        onChange={(e) => handleChange('errandType', e.target.value)}
                        className="mt-1.5 h-12 w-full rounded-xl border border-slate-200 bg-white px-4 text-[15px] text-[#1A2B3C] focus:border-[#0A9BF0] focus:outline-none focus:ring-2 focus:ring-[#0A9BF0]/20"
                      >
                        {ERRAND_TYPES.map((type) => (
                          <option key={type} value={type}>
                            {type}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="booking-items"
                      className="block text-[13.5px] font-semibold text-[#1A2B3C]"
                    >
                      List of Items or Task Details
                    </label>
                    <textarea
                      id="booking-items"
                      rows={4}
                      value={form.itemsList}
                      onChange={(e) => handleChange('itemsList', e.target.value)}
                      placeholder="List each item, quantity, preferred brand, or pickup and drop-off instructions..."
                      aria-invalid={Boolean(errors.itemsList)}
                      className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-[15px] leading-[1.55] text-[#1A2B3C] placeholder:text-slate-400 focus:border-[#0A9BF0] focus:outline-none focus:ring-2 focus:ring-[#0A9BF0]/20"
                    />
                    {errors.itemsList && (
                      <p className="mt-1.5 text-[12.5px] font-medium text-[#C44400]">
                        {errors.itemsList}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="booking-budget"
                      className="block text-[13.5px] font-semibold text-[#1A2B3C]"
                    >
                      Estimated Budget (₦)
                    </label>
                    <input
                      id="booking-budget"
                      type="text"
                      value={form.budget}
                      onChange={(e) => handleChange('budget', e.target.value)}
                      placeholder="e.g. ₦35,000"
                      aria-invalid={Boolean(errors.budget)}
                      className="mt-1.5 h-12 w-full rounded-xl border border-slate-200 bg-white px-4 text-[15px] text-[#1A2B3C] placeholder:text-slate-400 focus:border-[#0A9BF0] focus:outline-none focus:ring-2 focus:ring-[#0A9BF0]/20"
                    />
                    {errors.budget && (
                      <p className="mt-1.5 text-[12.5px] font-medium text-[#C44400]">
                        {errors.budget}
                      </p>
                    )}
                  </div>

                  <button
                    type="submit"
                    className="inline-flex h-13 w-full items-center justify-center gap-2.5 whitespace-nowrap rounded-xl bg-[#0A9BF0] px-6 text-[15.5px] font-semibold text-white shadow-[0_10px_24px_-8px_rgba(10,155,240,0.45)] transition-[background-color,transform] duration-150 hover:bg-[#0096E8] active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0A9BF0] focus-visible:ring-offset-2"
                  >
                    <MessageCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
                    <span>Prepare Booking for WhatsApp</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
