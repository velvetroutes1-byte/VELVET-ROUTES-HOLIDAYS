import { useEffect, useState, type FormEvent } from 'react';
import { VISA_CHECKLISTS, buildWhatsAppUrl } from '../data/travelData';

interface VisaPassportViewProps {
  initialQuery?: string;
}

function inferCountryFromQuery(query: string): string {
  const q = query.toLowerCase();
  if (q.includes('uk') || q.includes('britain') || q.includes('london')) return 'uk';
  if (q.includes('japan') || q.includes('tokyo') || q.includes('kyoto')) return 'japan';
  if (q.includes('uae') || q.includes('dubai')) return 'uae';
  return 'schengen';
}

export function VisaPassportView({ initialQuery = '' }: VisaPassportViewProps) {
  const [selectedCountry, setSelectedCountry] = useState<string>(
    initialQuery ? inferCountryFromQuery(initialQuery) : 'schengen',
  );
  const [applicantName, setApplicantName] = useState('');
  const [serviceType, setServiceType] = useState(
    initialQuery.toLowerCase().includes('visa')
      ? 'Visa Appointment & Filing'
      : 'Passport Renewal (Standard)',
  );
  const [city, setCity] = useState('');
  const [phone, setPhone] = useState('');
  const [passportWaUrl, setPassportWaUrl] = useState<string | null>(null);

  useEffect(() => {
    if (initialQuery) {
      setSelectedCountry(inferCountryFromQuery(initialQuery));
      if (initialQuery.toLowerCase().includes('visa')) {
        setServiceType('Visa Appointment & Filing');
      }
    }
  }, [initialQuery]);

  const activeChecklist = VISA_CHECKLISTS[selectedCountry] || VISA_CHECKLISTS.schengen;

  const scrollToPassportForm = (presetService?: string) => {
    if (presetService) {
      setServiceType(presetService);
    }
    document.getElementById('passport-form-section')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handlePassportSubmit = (e: FormEvent) => {
    e.preventDefault();
    const msg = `Hello Velvet Routes Holidays, I would like to book: ${serviceType}\nName: ${applicantName.trim()}\nCity: ${city.trim()}\nPhone: ${phone.trim()}`;
    setPassportWaUrl(buildWhatsAppUrl(msg));
  };

  return (
    <main className="flex-1 max-w-[1280px] mx-auto px-6 sm:px-8 py-12 w-full flex flex-col gap-12">
      {/* Page Header + Visa Eligibility Lookup */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-7 flex flex-col gap-3">
          <h1 className="font-display text-[32px] leading-[38px] sm:text-display-md text-light-on-surface text-balance">
            Visa Services &amp; Passport Appointments
          </h1>
          <p className="text-body-lg text-light-on-surface-variant text-pretty max-w-prose">
            Complete document verification, embassy form filing, biometrics slot booking, and priority passport appointments for families and frequent travelers.
          </p>
        </div>

        <div className="lg:col-span-5 rounded-lg bg-light-surface-container-lowest border border-light-outline-variant p-6 shadow-sm flex flex-col gap-4">
          <h2 className="font-title text-title-lg text-light-on-surface">
            Quick Visa Checklist Lookup
          </h2>
          <label className="flex flex-col gap-1.5">
            <span className="font-label text-label-md text-light-on-surface">
              Select destination country
            </span>
            <select
              value={selectedCountry}
              onChange={(e) => setSelectedCountry(e.target.value)}
              className="rounded border border-light-outline-variant bg-light-surface-container-lowest px-3.5 py-2.5 text-body-md text-light-on-surface focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none"
            >
              {Object.values(VISA_CHECKLISTS).map((item) => (
                <option key={item.id} value={item.id}>
                  {item.label}
                </option>
              ))}
            </select>
          </label>
          <div className="rounded bg-light-surface-container-low p-4 flex flex-col gap-2">
            <div className="flex items-center justify-between gap-2">
              <span className="font-label text-label-md text-light-primary">
                {activeChecklist.processingTime}
              </span>
              <span className="font-mono text-mono-md text-light-primary shrink-0">
                {activeChecklist.assistanceLabel}
              </span>
            </div>
            <p className="text-body-sm text-light-on-surface-variant">{activeChecklist.details}</p>
          </div>
        </div>
      </section>

      {/* Popular Visa Desks */}
      <section className="flex flex-col gap-6">
        <h2 className="font-headline text-headline-lg text-light-on-surface">
          All Visa Categories We Handle
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          <article className="h-full rounded-lg bg-light-surface-container-lowest border border-light-outline-variant p-6 flex flex-col justify-between gap-4 shadow-sm">
            <div className="flex flex-col gap-2">
              <div className="flex items-center justify-between">
                <span className="px-3 py-1 rounded-full bg-light-tertiary-container text-light-on-tertiary-container font-label text-label-sm">
                  Slots Available
                </span>
                <span className="font-mono text-mono-md text-light-on-surface-variant tabular-nums">
                  10–15 days
                </span>
              </div>
              <h3 className="font-headline text-headline-md text-light-on-surface">
                Schengen &amp; UK Visas
              </h3>
              <p className="text-body-md text-light-on-surface-variant text-pretty">
                Group family appointments, financial statement review, and embassy-compliant flight &amp; hotel reservations.
              </p>
            </div>
            <footer className="pt-4 border-t border-light-outline-variant flex items-center justify-between">
              <span className="font-mono text-mono-md text-light-primary">Custom Quote</span>
              <button
                type="button"
                onClick={() => scrollToPassportForm('Visa Appointment & Filing')}
                className="px-4 py-2 rounded bg-light-primary text-light-on-primary font-label text-label-md hover:bg-light-primary-container transition-colors duration-150 whitespace-nowrap"
              >
                Start Filing
              </button>
            </footer>
          </article>

          <article className="h-full rounded-lg bg-light-surface-container-lowest border border-light-outline-variant p-6 flex flex-col justify-between gap-4 shadow-sm">
            <div className="flex flex-col gap-2">
              <div className="flex items-center justify-between">
                <span className="px-3 py-1 rounded-full bg-light-secondary-container text-light-on-secondary-container font-label text-label-sm">
                  Express e-Visa
                </span>
                <span className="font-mono text-mono-md text-light-on-surface-variant tabular-nums">
                  3–5 days
                </span>
              </div>
              <h3 className="font-headline text-headline-md text-light-on-surface">
                UAE, Japan &amp; Singapore
              </h3>
              <p className="text-body-md text-light-on-surface-variant text-pretty">
                100% digital submission with photo resizing, sponsor verification, and instant PDF delivery to your inbox.
              </p>
            </div>
            <footer className="pt-4 border-t border-light-outline-variant flex items-center justify-between">
              <span className="font-mono text-mono-md text-light-primary">Custom Quote</span>
              <button
                type="button"
                onClick={() => scrollToPassportForm('Visa Appointment & Filing')}
                className="px-4 py-2 rounded bg-light-primary text-light-on-primary font-label text-label-md hover:bg-light-primary-container transition-colors duration-150 whitespace-nowrap"
              >
                Apply Online
              </button>
            </footer>
          </article>

          <article className="h-full rounded-lg bg-light-surface-container-lowest border border-light-outline-variant p-6 flex flex-col justify-between gap-4 shadow-sm">
            <div className="flex flex-col gap-2">
              <div className="flex items-center justify-between">
                <span className="px-3 py-1 rounded-full bg-light-surface-variant text-light-on-surface-variant font-label text-label-sm">
                  DS-160 Concierge
                </span>
                <span className="font-mono text-mono-md text-light-on-surface-variant tabular-nums">
                  Priority Watch
                </span>
              </div>
              <h3 className="font-headline text-headline-md text-light-on-surface">
                USA, Canada &amp; Australia
              </h3>
              <p className="text-body-md text-light-on-surface-variant text-pretty">
                Error-free DS-160 &amp; biometric scheduling, interview preparation, and continuous slot-rescheduling alerts.
              </p>
            </div>
            <footer className="pt-4 border-t border-light-outline-variant flex items-center justify-between">
              <span className="font-mono text-mono-md text-light-primary">Custom Quote</span>
              <button
                type="button"
                onClick={() => scrollToPassportForm('Visa Appointment & Filing')}
                className="px-4 py-2 rounded bg-light-primary text-light-on-primary font-label text-label-md hover:bg-light-primary-container transition-colors duration-150 whitespace-nowrap"
              >
                Book Consultation
              </button>
            </footer>
          </article>
        </div>
      </section>

      {/* Passport Appointment Booking Section */}
      <section
        id="passport-form-section"
        className="rounded-xl bg-light-surface-container-low border border-light-outline-variant p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
      >
        <div className="lg:col-span-5 flex flex-col gap-4">
          <h2 className="font-headline text-headline-md text-light-on-surface text-balance">
            Passport Appointment Concierge
          </h2>
          <p className="text-body-md text-light-on-surface-variant text-pretty">
            Need a fresh passport, minor passport, or urgent renewal before your family trip? We pre-fill your application, verify address &amp; identity proofs, and secure the earliest center slot.
          </p>
          <ul className="flex flex-col gap-2.5 text-body-md text-light-on-surface">
            <li className="flex items-center gap-2">
              <span className="material-symbols-outlined text-success" aria-hidden="true">
                check_circle
              </span>
              <span>Fresh &amp; Renewal Passports (Normal &amp; Tatkal)</span>
            </li>
            <li className="flex items-center gap-2">
              <span className="material-symbols-outlined text-success" aria-hidden="true">
                check_circle
              </span>
              <span>Child &amp; Minor Passport Consent Documentation</span>
            </li>
            <li className="flex items-center gap-2">
              <span className="material-symbols-outlined text-success" aria-hidden="true">
                check_circle
              </span>
              <span>Name Change, Page Exhaustion &amp; Damaged Booklet</span>
            </li>
          </ul>
        </div>

        <form
          onSubmit={handlePassportSubmit}
          className="lg:col-span-7 rounded-lg bg-light-surface-container-lowest border border-light-outline-variant p-6 grid grid-cols-1 sm:grid-cols-2 gap-4"
        >
          <label className="flex flex-col gap-1.5">
            <span className="font-label text-label-md text-light-on-surface">
              Applicant full name
            </span>
            <input
              type="text"
              required
              value={applicantName}
              onChange={(e) => setApplicantName(e.target.value)}
              placeholder="e.g., Rohan Kapoor"
              className="rounded border border-light-outline-variant bg-light-surface-container-lowest px-3.5 py-2.5 text-body-md text-light-on-surface focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none"
            />
          </label>
          <label className="flex flex-col gap-1.5">
            <span className="font-label text-label-md text-light-on-surface">Service type</span>
            <select
              value={serviceType}
              onChange={(e) => setServiceType(e.target.value)}
              className="rounded border border-light-outline-variant bg-light-surface-container-lowest px-3.5 py-2.5 text-body-md text-light-on-surface focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none"
            >
              <option>Passport Renewal (Standard)</option>
              <option>Urgent / Tatkal Passport Slot</option>
              <option>Fresh Adult / Minor Passport</option>
              <option>Visa Appointment &amp; Filing</option>
            </select>
          </label>
          <label className="flex flex-col gap-1.5">
            <span className="font-label text-label-md text-light-on-surface">
              Preferred city / center
            </span>
            <input
              type="text"
              required
              value={city}
              onChange={(e) => setCity(e.target.value)}
              placeholder="e.g., Thrissur, Kochi, or Mumbai"
              className="rounded border border-light-outline-variant bg-light-surface-container-lowest px-3.5 py-2.5 text-body-md text-light-on-surface focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none"
            />
          </label>
          <label className="flex flex-col gap-1.5">
            <span className="font-label text-label-md text-light-on-surface">
              Phone or WhatsApp
            </span>
            <input
              type="tel"
              required
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="+91 98765 43210"
              className="rounded border border-light-outline-variant bg-light-surface-container-lowest px-3.5 py-2.5 text-body-md text-light-on-surface focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none"
            />
          </label>

          {passportWaUrl && (
            <div className="sm:col-span-2 rounded p-3 bg-light-tertiary-container text-light-on-tertiary-container text-body-sm flex items-center justify-between gap-2">
              <span>Your visa &amp; passport request is ready for WhatsApp.</span>
              <a
                href={passportWaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-label underline shrink-0"
              >
                Open Chat
              </a>
            </div>
          )}

          <div className="sm:col-span-2 flex justify-end pt-2">
            <button
              type="submit"
              className="inline-flex items-center gap-2 px-6 py-3 rounded bg-success text-light-on-primary font-label text-label-lg hover:opacity-95 transition-opacity duration-150 whitespace-nowrap"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                chat
              </span>
              <span>Send on WhatsApp</span>
            </button>
          </div>
        </form>
      </section>
    </main>
  );
}
