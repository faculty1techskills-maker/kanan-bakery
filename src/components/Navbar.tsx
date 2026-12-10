import { useState } from 'react';
import { useBakery } from '../context/BakeryContext';
import { BAKERY_IMAGES, RoutePath } from '../data/bakeryData';
import { BakeryImage } from './BakeryImage';

const NAV_ITEMS: { label: string; path: RoutePath }[] = [
  { label: 'Home', path: '/' },
  { label: 'Our Menu', path: '/menu' },
  { label: 'Cakes', path: '/cakes' },
  { label: 'About Us', path: '/about' },
  { label: 'Contact', path: '/contact' },
];

export function Navbar() {
  const { route, navigate, cartCount, setIsCartOpen } = useBakery();
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNav = (path: RoutePath, hash?: string) => {
    setMobileOpen(false);
    navigate(path, hash ? { hash } : undefined);
  };

  const orderTarget = () => {
    setMobileOpen(false);
    if (route === '/') {
      const el = document.getElementById('menu');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    if (route === '/cakes') {
      const el = document.getElementById('custom-cake-enquiry');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    navigate('/menu', { hash: 'full-menu' });
  };

  const searchTarget = () => {
    if (route === '/') {
      const input = document.getElementById('product-search') as HTMLInputElement | null;
      if (input) {
        input.scrollIntoView({ behavior: 'smooth', block: 'center' });
        input.focus();
        return;
      }
    }
    navigate('/menu', { hash: 'menu-search' });
  };

  return (
    <header className="sticky top-0 z-40 bg-deep-cocoa text-on-primary border-b border-primary shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={() => handleNav('/')}
          className="flex items-center gap-3 shrink-0 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary rounded-md cursor-pointer"
        >
          <div className="bg-surface-container-lowest rounded-md px-2 py-1 flex items-center">
            <BakeryImage
              src={BAKERY_IMAGES.logo}
              alt="Kanan Bakery Mascot Logo"
              className="h-11 w-auto object-contain"
            />
          </div>
          <div className="hidden sm:flex flex-col">
            <span className="font-title text-title-md text-on-primary leading-tight whitespace-nowrap">
              Kanan Bakery
            </span>
            <span className="font-label text-label-sm text-secondary whitespace-nowrap">
              Bharuch, Gujarat
            </span>
          </div>
        </button>

        <nav aria-label="Main navigation" className="hidden md:flex items-center gap-6 lg:gap-8">
          {NAV_ITEMS.map((item) => {
            const active = route === item.path;
            return (
              <button
                key={item.path}
                type="button"
                onClick={() => handleNav(item.path)}
                className={`font-label text-label-lg whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer ${
                  active
                    ? 'text-secondary underline decoration-secondary decoration-2 underline-offset-4'
                    : 'text-on-primary hover:text-secondary'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={searchTarget}
            aria-label="Search menu"
            className="hidden sm:inline-flex items-center justify-center w-11 h-11 rounded-full bg-primary text-on-primary hover:bg-secondary hover:text-on-secondary transition-colors duration-150 cursor-pointer"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              search
            </span>
          </button>

          <button
            type="button"
            onClick={() => setIsCartOpen(true)}
            aria-label="Open shopping cart"
            className="relative inline-flex items-center justify-center w-11 h-11 rounded-full bg-primary text-on-primary hover:bg-secondary hover:text-on-secondary transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary cursor-pointer"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              shopping_bag
            </span>
            <span className="absolute -top-1 -right-1 min-w-[20px] h-5 px-1 rounded-full bg-secondary text-on-secondary text-label-sm font-label flex items-center justify-center tabular-nums">
              {cartCount}
            </span>
          </button>

          <button
            type="button"
            onClick={orderTarget}
            className="hidden sm:inline-flex items-center justify-center gap-2 rounded-full bg-secondary text-on-secondary px-5 py-3 h-11 font-label shadow-sm transition-transform duration-150 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-on-primary whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span className="text-label-lg">Order Now</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Open menu"
            aria-expanded={mobileOpen}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-full bg-primary text-on-primary cursor-pointer"
          >
            <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
              {mobileOpen ? 'close' : 'menu'}
            </span>
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden bg-primary border-t border-outline/40 px-4 py-4">
          <nav className="flex flex-col gap-3">
            {NAV_ITEMS.map((item) => {
              const active = route === item.path;
              return (
                <button
                  key={item.path}
                  type="button"
                  onClick={() => handleNav(item.path)}
                  className={`text-left font-label text-label-lg py-1.5 cursor-pointer ${
                    active ? 'text-secondary' : 'text-on-primary'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
            <button
              type="button"
              onClick={orderTarget}
              className="inline-flex items-center justify-center rounded-full bg-secondary text-on-secondary px-5 py-2.5 font-label text-label-lg cursor-pointer"
            >
              Order Now
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
