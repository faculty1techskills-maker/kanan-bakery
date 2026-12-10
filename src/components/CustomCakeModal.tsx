import { FormEvent, useState } from 'react';
import { useBakery } from '../context/BakeryContext';

export function CustomCakeModal() {
  const { isCustomCakeModalOpen, setIsCustomCakeModalOpen, submitCakeEnquiry } = useBakery();
  const [name, setName] = useState('');
  const [notes, setNotes] = useState('');

  if (!isCustomCakeModalOpen) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    submitCakeEnquiry({
      customerName: name,
      phone: '+91 98XXX XXXXX',
      occasion: 'Birthday',
      flavour: 'Custom Design',
      weight: '1 kg',
      notes: notes || 'Custom celebration cake enquiry',
    });
    setName('');
    setNotes('');
    setIsCustomCakeModalOpen(false);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="custom-cake-title"
    >
      <div
        onClick={() => setIsCustomCakeModalOpen(false)}
        className="fixed inset-0 bg-deep-cocoa/50"
      />
      <div className="relative w-full max-w-lg bg-surface-container-lowest rounded-xl p-6 sm:p-8 shadow-2xl border border-outline-variant">
        <div className="flex items-center justify-between pb-4 border-b border-outline-variant mb-5">
          <h2 id="custom-cake-title" className="font-title text-title-lg text-primary">
            Customize Your Cake
          </h2>
          <button
            type="button"
            onClick={() => setIsCustomCakeModalOpen(false)}
            aria-label="Close enquiry form"
            className="w-9 h-9 rounded-full bg-surface text-primary flex items-center justify-center cursor-pointer"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              close
            </span>
          </button>
        </div>
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <label className="flex flex-col gap-1">
            <span className="font-label text-label-md text-primary">Your Name</span>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g., Ananya Mehta"
              className="rounded-md bg-surface-container-low border border-outline-variant px-4 py-2.5 text-body-md text-on-surface focus:border-primary focus:outline-none focus:ring-2 focus:ring-secondary/40"
            />
          </label>
          <label className="flex flex-col gap-1">
            <span className="font-label text-label-md text-primary">Message on Cake &amp; Flavour</span>
            <textarea
              rows={3}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="e.g., Happy Birthday Aarav! Chocolate Truffle 1kg, Eggless"
              className="rounded-md bg-surface-container-low border border-outline-variant px-4 py-2.5 text-body-md text-on-surface focus:border-primary focus:outline-none focus:ring-2 focus:ring-secondary/40"
            />
          </label>
          <button
            type="submit"
            className="w-full rounded-full bg-secondary text-on-secondary px-6 py-3 font-label text-label-lg shadow-md hover:opacity-95 transition-opacity cursor-pointer"
          >
            Send Cake Enquiry
          </button>
        </form>
      </div>
    </div>
  );
}
