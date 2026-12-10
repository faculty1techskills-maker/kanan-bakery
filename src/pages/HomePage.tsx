import { useState } from 'react';
import { BakeryImage } from '../components/BakeryImage';
import { useBakery } from '../context/BakeryContext';
import {
  BAKERY_IMAGES,
  HOME_CATEGORIES,
  HomeFilterCategory,
  TESTIMONIALS,
} from '../data/bakeryData';

const HOME_FILTER_OPTIONS: { label: string; value: HomeFilterCategory }[] = [
  { label: 'All Treats', value: 'All' },
  { label: 'Cakes', value: 'Cakes' },
  { label: 'Pastries', value: 'Pastries' },
  { label: 'Cupcakes', value: 'Cupcakes' },
  { label: 'Cookies', value: 'Cookies' },
  { label: 'Puffs & Snacks', value: 'Puffs & Snacks' },
];

export function HomePage() {
  const {
    products,
    homeFilter,
    setHomeFilter,
    navigate,
    addToCart,
    setIsCustomCakeModalOpen,
    showToast,
  } = useBakery();
  const [searchQuery, setSearchQuery] = useState('');

  const featuredProducts = products.filter((p) => p.featuredHome);
  const query = searchQuery.trim().toLowerCase();
  const filteredProducts = featuredProducts.filter((product) => {
    const matchesCat = homeFilter === 'All' || product.homeFilter === homeFilter;
    const matchesSearch =
      !query ||
      product.name.toLowerCase().includes(query) ||
      (product.homeFilter || product.category).toLowerCase().includes(query);
    return matchesCat && matchesSearch;
  });

  const handleCategoryJump = (filter: HomeFilterCategory) => {
    setHomeFilter(filter);
    const el = document.getElementById('menu');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <main className="flex-1">
      {/* B. Dark Cocoa Hero Section */}
      <section
        id="home"
        className="relative overflow-hidden bg-deep-cocoa text-on-primary pt-10 pb-14 lg:pt-14 lg:pb-20"
      >
        <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
          <svg
            className="animate-float hidden lg:block absolute top-10 left-1/2 w-8 h-8 text-secondary opacity-85"
            viewBox="0 0 32 32"
            fill="currentColor"
          >
            <path d="M16 2l4.1 8.5 9.4 1.3-6.8 6.6 1.6 9.3L16 23.2l-8.3 4.5 1.6-9.3L2.5 11.8l9.4-1.3L16 2z" />
          </svg>
          <svg
            className="animate-float hidden sm:block absolute bottom-12 left-12 w-6 h-6 text-tertiary opacity-80"
            viewBox="0 0 32 32"
            fill="currentColor"
          >
            <path d="M16 28.5S4 20.6 4 11.6C4 7.4 7.3 4 11.4 4c2.4 0 4.6 1.2 4.6 3.1C16 5.2 18.2 4 20.6 4 24.7 4 28 7.4 28 11.6c0 9-12 16.9-12 16.9z" />
          </svg>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-6 flex flex-col items-start gap-5">
            <div className="inline-flex items-center gap-2 text-secondary">
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                auto_awesome
              </span>
              <span className="font-label text-label-md">Freshly Baked in Bharuch</span>
            </div>

            <h1 className="font-display text-display-lg-mobile md:text-display-lg text-on-primary text-balance leading-tight">
              Freshly Baked <span className="text-secondary">Happiness, Every Day!</span>
            </h1>

            <p className="font-body text-body-lg text-secondary-container max-w-prose text-pretty">
              From delicious cakes to crispy cookies, discover freshly baked treats made with love at Kanan Bakery.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-1">
              <a
                href="#categories"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-secondary text-on-secondary px-7 py-3 h-11 font-label shadow-md transition-transform duration-150 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-on-primary"
              >
                <span className="text-label-lg">Explore Our Menu</span>
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  arrow_forward
                </span>
              </a>

              <a
                href="#menu"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-primary text-on-primary border border-secondary/50 px-7 py-3 h-11 font-label shadow-md transition-transform duration-150 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary"
              >
                <span className="text-label-lg">Order Now</span>
              </a>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-outline/40 w-full">
              <div className="flex items-center gap-2.5">
                <span className="material-symbols-outlined text-secondary text-title-lg" aria-hidden="true">
                  eco
                </span>
                <span className="text-body-sm text-secondary-container">100% Fresh Ingredients</span>
              </div>
              <div className="flex items-center gap-2.5">
                <span className="material-symbols-outlined text-secondary text-title-lg" aria-hidden="true">
                  oven_gen
                </span>
                <span className="text-body-sm text-secondary-container">Baked Fresh Daily</span>
              </div>
              <div className="flex items-center gap-2.5">
                <span className="material-symbols-outlined text-secondary text-title-lg" aria-hidden="true">
                  favorite
                </span>
                <span className="text-body-sm text-secondary-container">Happiness Guaranteed</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 relative">
            <div className="relative rounded-xl overflow-hidden shadow-2xl border-4 border-primary">
              <BakeryImage
                src={BAKERY_IMAGES.heroSpread}
                alt="Freshly baked cakes, pastries, cupcakes, and breads at Kanan Bakery"
                className="w-full h-80 sm:h-96 lg:h-[430px] object-cover"
              />
              <div className="absolute bottom-4 right-4 w-24 h-24 rounded-full bg-secondary text-on-secondary shadow-xl flex flex-col items-center justify-center text-center p-2 border-4 border-deep-cocoa">
                <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                  workspace_premium
                </span>
                <span className="font-label text-label-sm leading-tight">Premium Quality</span>
              </div>
              <div className="absolute top-4 left-4 bg-deep-cocoa/90 text-on-primary rounded-full px-4 py-1.5 shadow-md flex items-center gap-2">
                <span className="material-symbols-outlined text-secondary text-title-md" aria-hidden="true">
                  bakery_dining
                </span>
                <span className="font-label text-label-sm">Freshly Baked Daily</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* C. Explore Our Categories (Pastel Cards) */}
      <section id="categories" className="py-14 lg:py-16 bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="flex flex-col gap-1">
              <div className="flex items-center gap-2">
                <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-primary">
                  Something Delicious for Everyone!
                </h2>
                <span className="material-symbols-outlined text-caramel text-title-lg" aria-hidden="true">
                  eco
                </span>
              </div>
              <p className="text-body-md text-on-surface-variant">
                From sweet celebration treats to crispy evening snacks, find your favourite baked delights.
              </p>
            </div>
            <button
              type="button"
              onClick={() => navigate('/menu')}
              className="inline-flex items-center gap-1.5 font-label text-label-lg text-primary hover:text-outline shrink-0 cursor-pointer"
            >
              <span>View All</span>
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                arrow_forward
              </span>
            </button>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-7 gap-4 items-stretch">
            {HOME_CATEGORIES.map((cat) => (
              <article
                key={cat.id}
                className={`${cat.bgClass} rounded-lg p-3.5 flex flex-col justify-between gap-3 transition-transform duration-150 hover:-translate-y-1 shadow-sm ${cat.colSpanClass || ''}`}
              >
                <div className="flex flex-col gap-2.5">
                  <BakeryImage
                    src={cat.image}
                    alt={cat.alt}
                    className="w-full h-28 object-cover rounded-md"
                  />
                  <h3 className="font-title text-title-md text-deep-cocoa leading-snug">
                    {cat.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => handleCategoryJump(cat.homeFilter)}
                  className="inline-flex items-center gap-1 font-label text-label-sm text-deep-cocoa hover:underline cursor-pointer"
                >
                  <span>Explore</span>
                  <span className="material-symbols-outlined text-label-lg" aria-hidden="true">
                    arrow_forward
                  </span>
                </button>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* D. Best Sellers inside Dark Cocoa Rounded Container */}
      <section id="menu" className="py-6 bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-deep-cocoa text-on-primary rounded-xl p-6 sm:p-10 shadow-xl flex flex-col gap-8">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
              <div className="flex flex-col gap-1.5">
                <div className="flex items-center gap-2.5">
                  <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-primary">
                    Our Customer Favourites ❤️
                  </h2>
                  <span className="material-symbols-outlined text-secondary text-headline-md" aria-hidden="true">
                    crown
                  </span>
                </div>
                <p className="text-body-md text-secondary-container">
                  Handpicked favourites, loved by our Bharuch customers. Sample prices in ₹ (placeholders).
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <label className="w-full sm:w-72">
                  <span className="sr-only">Search Best Sellers</span>
                  <div className="relative flex items-center">
                    <span
                      aria-hidden="true"
                      className="material-symbols-outlined text-outline absolute left-4 pointer-events-none"
                    >
                      search
                    </span>
                    <input
                      id="product-search"
                      type="search"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Search cakes, puffs, cookies..."
                      className="w-full rounded-full bg-surface-container-lowest border border-outline-variant pl-11 pr-4 py-2.5 text-body-md text-on-surface placeholder:text-outline focus:border-secondary focus:outline-none focus:ring-2 focus:ring-secondary/40"
                    />
                  </div>
                </label>
                <button
                  type="button"
                  onClick={() => navigate('/menu')}
                  className="inline-flex items-center gap-1.5 rounded-full border border-secondary/60 text-on-primary px-5 py-2.5 font-label text-label-md hover:bg-secondary hover:text-on-secondary transition-colors cursor-pointer"
                >
                  <span>View All</span>
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    arrow_forward
                  </span>
                </button>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter best sellers">
              {HOME_FILTER_OPTIONS.map((opt) => {
                const active = homeFilter === opt.value;
                return (
                  <button
                    key={opt.value}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setHomeFilter(opt.value)}
                    className={`rounded-full px-4 py-1.5 font-label text-label-md transition-colors cursor-pointer ${
                      active
                        ? 'bg-secondary text-on-secondary'
                        : 'bg-primary text-on-primary hover:bg-secondary hover:text-on-secondary'
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>

            {filteredProducts.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
                {filteredProducts.map((product) => (
                  <article
                    key={product.id}
                    className="bg-surface-container-lowest text-on-surface rounded-lg overflow-hidden p-4 flex flex-col justify-between gap-4 shadow-md"
                  >
                    <div className="flex flex-col gap-3">
                      <div className="relative">
                        <BakeryImage
                          src={product.image}
                          alt={product.alt}
                          className="w-full h-48 object-cover rounded-md"
                        />
                        {product.homeBadge && (
                          <span className="absolute top-2.5 left-2.5 text-label-sm font-label bg-secondary text-on-secondary px-3 py-0.5 rounded-full shadow-sm">
                            {product.homeBadge}
                          </span>
                        )}
                      </div>
                      <div className="flex flex-col gap-1">
                        <div className="flex items-start justify-between gap-2">
                          <h3 className="font-title text-title-md text-primary">{product.name}</h3>
                          <span className="font-title text-title-md text-deep-cocoa tabular-nums shrink-0">
                            ₹{product.price}
                          </span>
                        </div>
                        <p className="text-body-sm text-on-surface-variant text-pretty">
                          {product.description}
                        </p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        addToCart({
                          id: product.id,
                          name: product.name,
                          price: product.price,
                          image: product.image,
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
            ) : (
              <div className="text-center py-10 bg-primary rounded-lg flex flex-col items-center gap-2">
                <p className="font-title text-title-md text-on-primary">
                  No treats matched that search
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery('');
                    setHomeFilter('All');
                  }}
                  className="rounded-full bg-secondary text-on-secondary px-5 py-2 font-label text-label-md cursor-pointer"
                >
                  Show All Treats
                </button>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* G. About Us Section */}
      <section id="about" className="py-16 bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5 relative">
            <div className="rounded-xl overflow-hidden shadow-lg border-4 border-surface-container-lowest">
              <BakeryImage
                src={BAKERY_IMAGES.aboutInterior}
                alt="Warm neighbourhood bakery interior at Kanan Bakery"
                className="w-full h-80 object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col items-start gap-4">
            <span className="font-label text-label-md text-outline">• ABOUT US</span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-primary text-balance">
              A Little Happiness in Every Bite!
            </h2>
            <p className="text-body-md text-on-surface-variant text-pretty">
              Welcome to Kanan Bakery, your neighbourhood bakery in Bharuch. We believe every celebration deserves something sweet. From everyday snacks to special celebration cakes, we bring delicious flavours and happiness to every occasion.
            </p>
            <button
              type="button"
              onClick={() => navigate('/about')}
              className="inline-flex items-center gap-2 rounded-full border-2 border-primary text-primary px-6 py-2.5 font-label text-label-md hover:bg-primary hover:text-on-primary transition-colors cursor-pointer"
            >
              <span>Know More</span>
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                arrow_forward
              </span>
            </button>
          </div>

          <div className="lg:col-span-2 hidden lg:flex flex-col items-center justify-center text-center gap-2 rotate-6">
            <span className="font-title text-title-lg text-primary leading-tight">
              Real Ingredients
            </span>
            <span className="font-title text-title-lg text-outline leading-tight">Real Love</span>
            <span
              className="material-symbols-outlined text-tertiary text-headline-md"
              style={{ fontVariationSettings: "'FILL' 1" }}
              aria-hidden="true"
            >
              favorite
            </span>
          </div>
        </div>
      </section>

      {/* E. Golden Yellow Celebration Banner */}
      <section id="celebration" className="py-4 bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-secondary text-on-secondary rounded-xl p-6 sm:p-10 shadow-lg grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 flex flex-col items-start gap-4">
              <span className="font-label text-label-md bg-deep-cocoa text-on-primary px-4 py-1 rounded-full">
                Custom Celebration Cakes
              </span>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-deep-cocoa text-balance">
                Make Every Celebration Sweeter!
              </h2>
              <p className="text-body-lg text-deep-cocoa max-w-prose text-pretty">
                Birthday cakes, anniversary tiers, customised kids&apos; themes, and party desserts—crafted fresh to order in Bharuch.
              </p>
              <button
                type="button"
                onClick={() => setIsCustomCakeModalOpen(true)}
                className="inline-flex items-center gap-2 rounded-full bg-deep-cocoa text-on-primary px-7 py-3 h-11 font-label text-label-lg shadow-md hover:bg-primary transition-colors cursor-pointer"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  cake
                </span>
                <span>Customize Your Cake</span>
              </button>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-lg overflow-hidden shadow-xl border-4 border-deep-cocoa">
                <BakeryImage
                  src={BAKERY_IMAGES.celebrationCake}
                  alt="Custom celebration cake"
                  className="w-full h-64 sm:h-72 object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* F. Why Choose Kanan Bakery? */}
      <section className="py-14 bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-8">
          <div className="text-center max-w-2xl mx-auto flex flex-col items-center gap-1">
            <span className="font-label text-label-md text-outline">Our Promise</span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-primary">
              Why Choose Kanan Bakery?
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 items-stretch">
            <article className="bg-surface-container-lowest rounded-lg p-5 shadow-sm border border-outline-variant flex flex-col gap-2.5">
              <span className="material-symbols-outlined text-primary text-headline-md" aria-hidden="true">
                oven_gen
              </span>
              <h3 className="font-title text-title-md text-primary">Freshly Baked Every Day</h3>
              <p className="text-body-sm text-on-surface-variant">
                Warm loaves, flaky puffs, and soft sponges every morning.
              </p>
            </article>
            <article className="bg-surface-container-lowest rounded-lg p-5 shadow-sm border border-outline-variant flex flex-col gap-2.5">
              <span className="material-symbols-outlined text-primary text-headline-md" aria-hidden="true">
                eco
              </span>
              <h3 className="font-title text-title-md text-primary">Quality Ingredients</h3>
              <p className="text-body-sm text-on-surface-variant">
                Rich cocoa, creamy butter, and trusted local dairy.
              </p>
            </article>
            <article className="bg-surface-container-lowest rounded-lg p-5 shadow-sm border border-outline-variant flex flex-col gap-2.5">
              <span className="material-symbols-outlined text-primary text-headline-md" aria-hidden="true">
                sentiment_very_satisfied
              </span>
              <h3 className="font-title text-title-md text-primary">Delicious Taste</h3>
              <p className="text-body-sm text-on-surface-variant">
                Balanced sweetness crafted for Indian family celebrations.
              </p>
            </article>
            <article className="bg-surface-container-lowest rounded-lg p-5 shadow-sm border border-outline-variant flex flex-col gap-2.5">
              <span
                className="material-symbols-outlined text-primary text-headline-md"
                style={{ fontVariationSettings: "'FILL' 1" }}
                aria-hidden="true"
              >
                favorite
              </span>
              <h3 className="font-title text-title-md text-primary">Made with Love</h3>
              <p className="text-body-sm text-on-surface-variant">
                Every cake and cookie box is packed with warmth.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* H. Testimonials & I. Location/Contact */}
      <section id="contact" className="py-14 bg-surface-container-low border-t border-outline-variant/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-14">
          <div className="flex flex-col gap-8">
            <div className="text-center flex flex-col items-center gap-1">
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-primary">
                Sweet Words from Our Customers
              </h2>
              <p className="text-body-sm text-outline">Sample fictional placeholder reviews</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
              {TESTIMONIALS.map((item) => (
                <article
                  key={item.author}
                  className="bg-surface-container-lowest rounded-lg p-6 shadow-sm border border-outline-variant flex flex-col justify-between gap-4"
                >
                  <p className="text-body-md text-on-surface">{item.quote}</p>
                  <div className="pt-3 border-t border-outline-variant/60 flex items-center justify-between">
                    <span className="font-title text-title-md text-primary">{item.author}</span>
                    <span className="text-body-sm text-outline">{item.location}</span>
                  </div>
                </article>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            <div className="lg:col-span-5 bg-surface-container-lowest rounded-xl p-7 shadow-sm border border-outline-variant flex flex-col justify-between gap-5">
              <div className="flex flex-col gap-4">
                <h2 className="font-headline text-headline-md text-primary">
                  Visit Your Favourite Bakery!
                </h2>
                <p className="text-body-md text-on-surface-variant">
                  Kanan Bakery, Bharuch, Gujarat, India
                </p>
                <p className="text-body-md text-on-surface-variant tabular-nums">
                  Phone: +91 98XXX XXXXX (Placeholder)
                </p>
                <p className="text-body-md text-on-surface-variant">
                  Hours: Mon – Sun, 8:00 AM – 9:30 PM (Placeholder)
                </p>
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
            <div className="lg:col-span-7 bg-surface-container-lowest rounded-xl p-4 shadow-sm border border-outline-variant">
              <div className="h-full min-h-[220px] rounded-lg bg-surface-container border border-outline-variant flex flex-col items-center justify-center p-6 text-center gap-2">
                <span className="material-symbols-outlined text-headline-lg text-primary" aria-hidden="true">
                  location_on
                </span>
                <p className="font-title text-title-lg text-primary">
                  Kanan Bakery — Bharuch, Gujarat
                </p>
                <p className="text-body-sm text-outline">Google Maps Location Placeholder</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
