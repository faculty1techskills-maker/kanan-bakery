import { FormEvent, useState } from 'react';
import { useBakery } from '../context/BakeryContext';

export function ContactPage() {
  const { submitContactMessage, showToast } = useBakery();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim() || !message.trim()) return;
    submitContactMessage(name, phone, message);
    setName('');
    setPhone('');
    setMessage('');
  };

  return (
    <main className="flex-1">
      {/* Deep Cocoa Page Header */}
      <section className="py-12 lg:py-16 bg-deep-cocoa text-on-primary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center flex flex-col items-center gap-3">
          <div className="inline-flex items-center gap-2 text-secondary">
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              location_on
            </span>
            <span className="font-label text-label-md">Bharuch, Gujarat</span>
          </div>
          <h1 className="font-display text-display-lg-mobile md:text-display-lg text-on-primary text-balance leading-tight">
            Visit Your <span className="text-secondary">Favourite Bakery!</span>
          </h1>
          <p className="font-body text-body-lg text-secondary-container max-w-2xl text-pretty">
            Drop by for warm puffs, freshly baked breads, or custom cake consultations in Bharuch.
          </p>
        </div>
      </section>

      {/* Contact Grid + Enquiry Form */}
      <section className="py-16 bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Details + Map Placeholder */}
          <div className="lg:col-span-6 flex flex-col gap-6">
            <div className="bg-surface-container-lowest rounded-xl p-7 shadow-sm border border-outline-variant flex flex-col gap-5">
              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-full bg-secondary-container text-primary flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    location_on
                  </span>
                </div>
                <div>
                  <h2 className="font-title text-title-md text-primary">Kanan Bakery</h2>
                  <p className="text-body-md text-on-surface-variant">
                    Bharuch, Gujarat, India (Exact street address placeholder)
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-full bg-secondary-container text-primary flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    call
                  </span>
                </div>
                <div>
                  <h2 className="font-title text-title-md text-primary">Phone</h2>
                  <p className="text-body-md text-on-surface-variant tabular-nums">
                    +91 98XXX XXXXX (Placeholder)
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-full bg-secondary-container text-primary flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    schedule
                  </span>
                </div>
                <div>
                  <h2 className="font-title text-title-md text-primary">Business Hours</h2>
                  <p className="text-body-md text-on-surface-variant">
                    Mon – Sun: 8:00 AM – 9:30 PM (Placeholder)
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => showToast('WhatsApp ordering placeholder ready!')}
                className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-success text-on-success px-6 py-3.5 font-label text-label-lg shadow-md hover:opacity-95 transition-opacity cursor-pointer"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  chat
                </span>
                <span>Order on WhatsApp</span>
              </button>
            </div>

            <div className="bg-surface-container-lowest rounded-xl p-4 shadow-sm border border-outline-variant">
              <div className="min-h-[240px] rounded-lg bg-surface-container border border-outline-variant flex flex-col items-center justify-center p-6 text-center gap-3">
                <div className="w-14 h-14 rounded-full bg-secondary text-on-secondary flex items-center justify-center shadow-md">
                  <span className="material-symbols-outlined text-headline-md" aria-hidden="true">
                    storefront
                  </span>
                </div>
                <h3 className="font-title text-title-lg text-primary">Kanan Bakery — Bharuch</h3>
                <p className="text-body-md text-on-surface-variant">
                  Google Maps location placeholder. Connect your verified Bharuch storefront pin here.
                </p>
              </div>
            </div>
          </div>

          {/* Right: Contact / Party Order Form */}
          <div className="lg:col-span-6 bg-surface-container-lowest rounded-xl p-7 sm:p-8 shadow-sm border border-outline-variant flex flex-col gap-5">
            <div className="flex flex-col gap-1">
              <h2 className="font-headline text-headline-md text-primary">Send Us a Message</h2>
              <p className="text-body-md text-on-surface-variant">
                Questions about bulk party snacks, gift boxes, or custom cakes? Write to us below.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <label className="flex flex-col gap-1">
                <span className="font-label text-label-md text-primary">Your Name</span>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g., Rohan Desai"
                  className="rounded-md bg-surface-container-low border border-outline-variant px-4 py-2.5 text-body-md text-on-surface focus:border-primary focus:outline-none focus:ring-2 focus:ring-secondary/40"
                />
              </label>

              <label className="flex flex-col gap-1">
                <span className="font-label text-label-md text-primary">
                  Phone Number (Placeholder)
                </span>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91 98XXX XXXXX"
                  className="rounded-md bg-surface-container-low border border-outline-variant px-4 py-2.5 text-body-md text-on-surface focus:border-primary focus:outline-none focus:ring-2 focus:ring-secondary/40"
                />
              </label>

              <label className="flex flex-col gap-1">
                <span className="font-label text-label-md text-primary">Your Message</span>
                <textarea
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell us what you are looking for..."
                  className="rounded-md bg-surface-container-low border border-outline-variant px-4 py-2.5 text-body-md text-on-surface focus:border-primary focus:outline-none focus:ring-2 focus:ring-secondary/40"
                />
              </label>

              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-deep-cocoa text-on-primary px-6 py-3.5 font-label text-label-lg shadow-md hover:bg-primary transition-colors cursor-pointer"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  send
                </span>
                <span>Send Message</span>
              </button>
            </form>
          </div>
        </div>
      </section>
    </main>
  );
}
