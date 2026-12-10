import { FormEvent, useState } from 'react';
import { BakeryImage } from '../components/BakeryImage';
import { useBakery } from '../context/BakeryContext';
import { BAKERY_IMAGES } from '../data/bakeryData';

export function CakesPage() {
  const { products, navigate, addToCart, submitCakeEnquiry } = useBakery();

  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [occasion, setOccasion] = useState('Birthday');
  const [flavour, setFlavour] = useState('Chocolate Truffle');
  const [weight, setWeight] = useState('500g');
  const [notes, setNotes] = useState('');

  const signatureCakes = products.filter((p) => p.featuredCake);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!customerName.trim() || !phone.trim()) return;
    submitCakeEnquiry({
      customerName,
      phone,
      occasion,
      flavour,
      weight,
      notes,
    });
    setCustomerName('');
    setPhone('');
    setOccasion('Birthday');
    setFlavour('Chocolate Truffle');
    setWeight('500g');
    setNotes('');
  };

  return (
    <main className="flex-1">
      {/* Deep Cocoa Celebration Hero */}
      <section className="py-12 lg:py-16 bg-deep-cocoa text-on-primary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 flex flex-col items-start gap-5">
            <div className="inline-flex items-center gap-2 text-secondary">
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                cake
              </span>
              <span className="font-label text-label-md">Custom Celebration Cakes</span>
            </div>
            <h1 className="font-display text-display-lg-mobile md:text-display-lg text-on-primary text-balance leading-tight">
              Make Every Celebration <span className="text-secondary">Sweeter!</span>
            </h1>
            <p className="font-body text-body-lg text-secondary-container text-pretty">
              From kids&apos; cartoon birthday cakes to multi-tier anniversary creations, our Bharuch bakers craft every cake fresh to order with 100% eggless options.
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-1">
              <a
                href="#custom-cake-enquiry"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-secondary text-on-secondary px-7 py-3 h-11 font-label shadow-md hover:-translate-y-0.5 transition-transform duration-150"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  edit_note
                </span>
                <span className="text-label-lg">Customize Your Cake</span>
              </a>
              <a
                href="#signature-cakes"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-primary text-on-primary border border-secondary/50 px-7 py-3 h-11 font-label shadow-md hover:-translate-y-0.5 transition-transform duration-150"
              >
                <span className="text-label-lg">View Signature Cakes</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-6 relative">
            <div className="relative rounded-xl overflow-hidden shadow-2xl border-4 border-primary">
              <BakeryImage
                src={BAKERY_IMAGES.celebrationCake}
                alt="Custom two-tier celebration cake"
                className="w-full h-80 sm:h-96 object-cover"
              />
              <div className="absolute bottom-4 right-4 w-24 h-24 rounded-full bg-secondary text-on-secondary shadow-xl flex flex-col items-center justify-center text-center p-2 border-4 border-deep-cocoa">
                <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                  workspace_premium
                </span>
                <span className="font-label text-label-sm leading-tight">100% Eggless</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Signature Cakes inside Dark Cocoa Rounded Showcase */}
      <section id="signature-cakes" className="py-14 bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-deep-cocoa text-on-primary rounded-xl p-6 sm:p-10 shadow-xl flex flex-col gap-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div className="flex flex-col gap-1.5">
                <span className="font-label text-label-md text-secondary">Ready to Order</span>
                <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-primary">
                  Signature Celebration Cakes
                </h2>
                <p className="text-body-sm text-secondary-container">
                  Sample prices shown in ₹ (500g starting price) as placeholders.
                </p>
              </div>
              <button
                type="button"
                onClick={() => navigate('/menu')}
                className="inline-flex items-center gap-1.5 rounded-full border border-secondary/60 text-on-primary px-5 py-2.5 font-label text-label-md hover:bg-secondary hover:text-on-secondary transition-colors shrink-0 cursor-pointer"
              >
                <span>Full Menu</span>
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  arrow_forward
                </span>
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
              {signatureCakes.map((cake, idx) => (
                <article
                  key={cake.id}
                  className="bg-surface-container-lowest text-on-surface rounded-lg overflow-hidden p-4 flex flex-col justify-between gap-4 shadow-md"
                >
                  <div className="flex flex-col gap-3">
                    <div className="relative">
                      <BakeryImage
                        src={cake.image}
                        alt={cake.alt}
                        className="w-full h-52 object-cover rounded-md"
                      />
                      <span
                        className={`absolute top-2.5 left-2.5 text-label-sm font-label px-3 py-0.5 rounded-full shadow-sm ${
                          idx === 1
                            ? 'bg-tertiary-container text-on-tertiary-container'
                            : 'bg-secondary text-on-secondary'
                        }`}
                      >
                        {cake.cakeBadge || '500g / 1kg'}
                      </span>
                    </div>
                    <div className="flex flex-col gap-1">
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="font-title text-title-md text-primary">{cake.name}</h3>
                        <span className="font-title text-title-md text-deep-cocoa tabular-nums shrink-0">
                          ₹{cake.price}
                        </span>
                      </div>
                      <p className="text-body-sm text-on-surface-variant">
                        {cake.cakeDescription || cake.description}
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      addToCart({
                        id: cake.id,
                        name: cake.name,
                        price: cake.price,
                        image: cake.image,
                      })
                    }
                    className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-deep-cocoa text-on-primary px-4 py-2.5 font-label text-label-md hover:bg-primary transition-colors cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                      shopping_cart
                    </span>
                    <span>Add to Cart</span>
                  </button>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Custom Cake Enquiry Form inside Golden Yellow Accent Frame */}
      <section id="custom-cake-enquiry" className="py-10 pb-16 bg-surface">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-secondary rounded-xl p-5 sm:p-8 shadow-lg">
            <div className="bg-surface-container-lowest rounded-lg p-6 sm:p-10 shadow-sm flex flex-col gap-6">
              <div className="text-center flex flex-col items-center gap-2">
                <span className="font-label text-label-md text-outline">Tailored to Your Party</span>
                <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-primary">
                  Custom Cake Enquiry Form
                </h2>
                <p className="text-body-md text-on-surface-variant">
                  Tell us your occasion, flavour, and design idea—our bakers will get back to you.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <label className="flex flex-col gap-1">
                    <span className="font-label text-label-md text-primary">Your Name</span>
                    <input
                      type="text"
                      required
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder="e.g., Priya Patel"
                      className="rounded-md bg-surface-container-low border border-outline-variant px-4 py-2.5 text-body-md text-on-surface focus:border-primary focus:outline-none focus:ring-2 focus:ring-secondary/40"
                    />
                  </label>
                  <label className="flex flex-col gap-1">
                    <span className="font-label text-label-md text-primary">
                      Phone / WhatsApp (Placeholder)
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
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <label className="flex flex-col gap-1">
                    <span className="font-label text-label-md text-primary">Occasion</span>
                    <select
                      value={occasion}
                      onChange={(e) => setOccasion(e.target.value)}
                      className="rounded-md bg-surface-container-low border border-outline-variant px-4 py-2.5 text-body-md text-on-surface focus:border-primary focus:outline-none focus:ring-2 focus:ring-secondary/40"
                    >
                      <option>Birthday</option>
                      <option>Anniversary</option>
                      <option>Baby Shower</option>
                      <option>Engagement</option>
                    </select>
                  </label>
                  <label className="flex flex-col gap-1">
                    <span className="font-label text-label-md text-primary">Flavour</span>
                    <select
                      value={flavour}
                      onChange={(e) => setFlavour(e.target.value)}
                      className="rounded-md bg-surface-container-low border border-outline-variant px-4 py-2.5 text-body-md text-on-surface focus:border-primary focus:outline-none focus:ring-2 focus:ring-secondary/40"
                    >
                      <option>Chocolate Truffle</option>
                      <option>Black Forest</option>
                      <option>Red Velvet</option>
                      <option>Pineapple Cream</option>
                    </select>
                  </label>
                  <label className="flex flex-col gap-1">
                    <span className="font-label text-label-md text-primary">Weight</span>
                    <select
                      value={weight}
                      onChange={(e) => setWeight(e.target.value)}
                      className="rounded-md bg-surface-container-low border border-outline-variant px-4 py-2.5 text-body-md text-on-surface focus:border-primary focus:outline-none focus:ring-2 focus:ring-secondary/40"
                    >
                      <option>500g</option>
                      <option>1 kg</option>
                      <option>2 kg</option>
                      <option>Multi-Tier (3 kg+)</option>
                    </select>
                  </label>
                </div>

                <label className="flex flex-col gap-1">
                  <span className="font-label text-label-md text-primary">
                    Message on Cake &amp; Theme Notes
                  </span>
                  <textarea
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Write the name, theme colour, or eggless preference..."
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
                  <span>Submit Cake Enquiry</span>
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
