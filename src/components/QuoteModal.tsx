import { useState, type FormEvent } from 'react';
import { buildWhatsAppUrl } from '../data/travelData';

interface QuoteModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultDestination?: string;
}

export function QuoteModal({ isOpen, onClose, defaultDestination = '' }: QuoteModalProps) {
  const [name, setName] = useState('');
  const [destination, setDestination] = useState(defaultDestination);
  const [phone, setPhone] = useState('');
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedDest = destination.trim();
    const trimmedPhone = phone.trim();

    if (!trimmedName || !trimmedDest || !trimmedPhone) {
      setErrorMsg('Please enter your name, destination or service, and phone number.');
      return;
    }

    setErrorMsg(null);
    const msg = `Hello Velvet Routes Holidays, I would like a custom trip quote.\nName: ${trimmedName}\nDestination/Service: ${trimmedDest}\nPhone: ${trimmedPhone}`;
    setSubmittedUrl(buildWhatsAppUrl(msg));
  };

  const handleClose = () => {
    setSubmittedUrl(null);
    setErrorMsg(null);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-light-scrim/60 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="quote-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) handleClose();
      }}
    >
      <div className="w-full max-w-lg rounded-lg bg-light-surface-container-lowest border border-light-outline-variant p-6 shadow-xl flex flex-col gap-5">
        <div className="flex items-start justify-between gap-4">
          <div className="flex flex-col gap-1">
            <h3 id="quote-modal-title" className="font-headline text-headline-md text-light-on-surface">
              Request a Custom Trip Quote
            </h3>
            <p className="text-body-sm text-light-on-surface-variant">
              Share your travel goals to message our senior advisors directly on WhatsApp.
            </p>
          </div>
          <button
            type="button"
            aria-label="Close dialog"
            onClick={handleClose}
            className="inline-flex items-center justify-center w-9 h-9 rounded-full border border-light-outline-variant text-light-on-surface hover:bg-light-surface-container-low shrink-0"
          >
            <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
              close
            </span>
          </button>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <label className="flex flex-col gap-1">
            <span className="font-label text-label-md text-light-on-surface">Full name</span>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g., Ananya Mehta"
              className="rounded border border-light-outline-variant bg-light-surface-container-lowest px-3.5 py-2.5 text-body-md text-light-on-surface focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none"
            />
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <label className="flex flex-col gap-1">
              <span className="font-label text-label-md text-light-on-surface">
                Destination or service
              </span>
              <input
                type="text"
                required
                value={destination}
                onChange={(e) => setDestination(e.target.value)}
                placeholder="e.g., Europe + Schengen Visa"
                className="rounded border border-light-outline-variant bg-light-surface-container-lowest px-3.5 py-2.5 text-body-md text-light-on-surface focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none"
              />
            </label>
            <label className="flex flex-col gap-1">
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
          </div>

          {errorMsg && (
            <div
              role="alert"
              className="rounded p-3 bg-light-error-container text-light-on-error-container text-body-sm"
            >
              {errorMsg}
            </div>
          )}

          {submittedUrl && (
            <div className="rounded p-3 bg-light-tertiary-container text-light-on-tertiary-container text-body-sm flex items-center justify-between gap-3">
              <span>Your custom trip quote request is ready for WhatsApp.</span>
              <a
                href={submittedUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-label underline shrink-0"
              >
                Open Chat
              </a>
            </div>
          )}

          <div className="flex items-center justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={handleClose}
              className="px-4 py-2.5 rounded border border-light-outline-variant text-light-on-surface font-label text-label-lg hover:bg-light-surface-container-low whitespace-nowrap"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded bg-success text-light-on-primary font-label text-label-lg hover:opacity-95 whitespace-nowrap"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                chat
              </span>
              <span>Send on WhatsApp</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
