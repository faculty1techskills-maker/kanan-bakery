import { useState } from 'react';
import { BakeryImage } from '../components/BakeryImage';
import { useBakery } from '../context/BakeryContext';
import { MenuCategory } from '../data/bakeryData';

const MENU_CATEGORIES: { label: string; value: MenuCategory | 'All' }[] = [
  { label: 'All Items', value: 'All' },
  { label: 'Birthday Cakes', value: 'Birthday Cakes' },
  { label: 'Pastries', value: 'Pastries' },
  { label: 'Cupcakes', value: 'Cupcakes' },
  { label: 'Cookies', value: 'Cookies' },
  { label: 'Breads', value: 'Breads' },
  { label: 'Puffs & Snacks', value: 'Puffs & Snacks' },
  { label: 'Chocolates & Desserts', value: 'Chocolates & Desserts' },
];

export function MenuPage() {
  const { products, menuFilter, setMenuFilter, addToCart } = useBakery();
  const [searchQuery, setSearchQuery] = useState('');

  const query = searchQuery.trim().toLowerCase();
  const filteredProducts = products.filter((item) => {
    const matchesCat = menuFilter === 'All' || item.category === menuFilter;
    const matchesSearch =
      !query ||
      item.name.toLowerCase().includes(query) ||
      item.category.toLowerCase().includes(query) ||
      item.description.toLowerCase().includes(query);
    return matchesCat && matchesSearch;
  });

  return (
    <main className="flex-1">
      {/* Deep Cocoa Page Banner */}
      <section className="bg-deep-cocoa text-on-primary py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="flex flex-col items-start gap-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 text-secondary">
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                restaurant_menu
              </span>
              <span className="font-label text-label-md">Freshly Baked Daily in Bharuch</span>
            </div>
            <h1 className="font-display text-display-lg-mobile md:text-display-lg text-on-primary text-balance leading-tight">
              Explore Our Full <span className="text-secondary">Bakery Menu</span>
            </h1>
            <p className="font-body text-body-lg text-secondary-container text-pretty">
              Browse cakes, pastries, cupcakes, cookies, breads, hot puffs, and handmade chocolates. Sample prices shown in ₹ as placeholders.
            </p>
          </div>

          <label className="w-full md:w-80 flex flex-col gap-1">
            <span className="sr-only">Search Menu</span>
            <div className="relative flex items-center">
              <span
                aria-hidden="true"
                className="material-symbols-outlined text-outline absolute left-4 pointer-events-none"
              >
                search
              </span>
              <input
                id="menu-search"
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search cakes, puffs, breads..."
                className="w-full rounded-full bg-surface-container-lowest border border-outline-variant pl-11 pr-4 py-2.5 text-body-md text-on-surface placeholder:text-outline focus:border-secondary focus:outline-none focus:ring-2 focus:ring-secondary/40"
              />
            </div>
          </label>
        </div>
      </section>

      {/* Full Menu inside Dark Cocoa Rounded Showcase */}
      <section id="full-menu" className="py-12 lg:py-16 bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-deep-cocoa text-on-primary rounded-xl p-6 sm:p-10 shadow-xl flex flex-col gap-8">
            <div className="flex flex-wrap items-center gap-2.5" role="group" aria-label="Filter bakery menu">
              {MENU_CATEGORIES.map((cat) => {
                const active = menuFilter === cat.value;
                return (
                  <button
                    key={cat.value}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setMenuFilter(cat.value)}
                    className={`rounded-full px-4 py-2 font-label text-label-md shadow-sm transition-colors duration-150 cursor-pointer ${
                      active
                        ? 'bg-secondary text-on-secondary'
                        : 'bg-primary text-on-primary hover:bg-secondary hover:text-on-secondary'
                    }`}
                  >
                    {cat.label}
                  </button>
                );
              })}
            </div>

            {filteredProducts.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
                {filteredProducts.map((item) => {
                  const badgeStyle =
                    item.badge === 'Eggless Option' || item.badge === 'Hot & Crispy'
                      ? item.id === 'black-forest-cake'
                        ? 'bg-tertiary-container text-on-tertiary-container'
                        : 'bg-secondary text-on-secondary'
                      : item.badge === "Kids' Favourite" ||
                        item.badge === 'Box of 4' && item.category === 'Cupcakes' ||
                        item.badge === 'Gift Pack'
                      ? 'bg-tertiary-container text-on-tertiary-container'
                      : 'bg-secondary-container text-on-secondary-container';

                  return (
                    <article
                      key={item.id}
                      className="bg-surface-container-lowest text-on-surface rounded-lg overflow-hidden p-4 flex flex-col justify-between gap-4 shadow-md"
                    >
                      <div className="flex flex-col gap-3">
                        <div className="relative">
                          <BakeryImage
                            src={item.image}
                            alt={item.alt}
                            className="w-full h-48 object-cover rounded-md"
                          />
                          {item.badge && (
                            <span
                              className={`absolute top-2.5 left-2.5 text-label-sm font-label px-3 py-0.5 rounded-full shadow-sm ${badgeStyle}`}
                            >
                              {item.badge}
                            </span>
                          )}
                          {!item.inStock && (
                            <span className="absolute top-2.5 right-2.5 text-label-sm font-label bg-tertiary-container text-on-tertiary-container px-2.5 py-0.5 rounded-full shadow-sm">
                              Low Stock
                            </span>
                          )}
                        </div>
                        <div className="flex flex-col gap-1">
                          <div className="flex items-start justify-between gap-2">
                            <h2 className="font-title text-title-md text-primary">{item.name}</h2>
                            <span className="font-title text-title-md text-deep-cocoa tabular-nums shrink-0">
                              ₹{item.price}
                            </span>
                          </div>
                          <p className="text-body-sm text-on-surface-variant">{item.description}</p>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() =>
                          addToCart({
                            id: item.id,
                            name: item.name,
                            price: item.price,
                            image: item.image,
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
                  );
                })}
              </div>
            ) : (
              <div className="text-center py-10 bg-primary rounded-lg flex flex-col items-center gap-2">
                <span className="material-symbols-outlined text-headline-lg text-secondary" aria-hidden="true">
                  cookie
                </span>
                <p className="font-title text-title-md text-on-primary">
                  No menu items matched that search
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery('');
                    setMenuFilter('All');
                  }}
                  className="rounded-full bg-secondary text-on-secondary px-5 py-2 font-label text-label-md cursor-pointer"
                >
                  Show All Items
                </button>
              </div>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}
