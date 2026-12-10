import { useBakery } from '../context/BakeryContext';
import { BAKERY_IMAGES } from '../data/bakeryData';
import { BakeryImage } from './BakeryImage';

export function Footer() {
  const { navigate } = useBakery();

  return (
    <footer className="bg-deep-cocoa text-on-primary pt-14 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-outline/40">
          <div className="md:col-span-4 flex flex-col items-start gap-4">
            <div className="flex items-center gap-3 bg-surface-container-lowest rounded-lg px-3 py-2">
              <BakeryImage
                src={BAKERY_IMAGES.logo}
                alt="Kanan Bakery Logo"
                className="h-11 w-auto object-contain"
              />
              <span className="font-title text-title-md text-primary">Kanan Bakery</span>
            </div>
            <p className="text-body-sm text-secondary-container max-w-xs">
              Freshly baked cakes, pastries, cookies, breads, and crispy puffs made with love in Bharuch, Gujarat.
            </p>
          </div>

          <div className="md:col-span-2 flex flex-col items-start gap-2.5">
            <h3 className="font-title text-title-md text-secondary">Quick Links</h3>
            <button
              type="button"
              onClick={() => navigate('/')}
              className="text-body-sm text-secondary-container hover:text-secondary cursor-pointer"
            >
              Home
            </button>
            <button
              type="button"
              onClick={() => navigate('/menu')}
              className="text-body-sm text-secondary-container hover:text-secondary cursor-pointer"
            >
              Our Menu
            </button>
            <button
              type="button"
              onClick={() => navigate('/cakes')}
              className="text-body-sm text-secondary-container hover:text-secondary cursor-pointer"
            >
              Cakes
            </button>
            <button
              type="button"
              onClick={() => navigate('/about')}
              className="text-body-sm text-secondary-container hover:text-secondary cursor-pointer"
            >
              About Us
            </button>
            <button
              type="button"
              onClick={() => navigate('/admin')}
              className="text-body-sm text-secondary-container hover:text-secondary cursor-pointer"
            >
              Admin Panel
            </button>
          </div>

          <div className="md:col-span-3 flex flex-col items-start gap-2.5">
            <h3 className="font-title text-title-md text-secondary">Our Treats</h3>
            <button
              type="button"
              onClick={() => navigate('/cakes')}
              className="text-body-sm text-secondary-container hover:text-secondary cursor-pointer"
            >
              Custom Birthday Cakes
            </button>
            <button
              type="button"
              onClick={() => navigate('/menu', { menuFilter: 'Pastries' })}
              className="text-body-sm text-secondary-container hover:text-secondary cursor-pointer"
            >
              Pastries &amp; Cupcakes
            </button>
            <button
              type="button"
              onClick={() => navigate('/menu', { menuFilter: 'Cookies' })}
              className="text-body-sm text-secondary-container hover:text-secondary cursor-pointer"
            >
              Butter Cookies
            </button>
            <button
              type="button"
              onClick={() => navigate('/menu', { menuFilter: 'Puffs & Snacks' })}
              className="text-body-sm text-secondary-container hover:text-secondary cursor-pointer"
            >
              Hot Veg Puffs
            </button>
          </div>

          <div className="md:col-span-3 flex flex-col gap-2.5">
            <h3 className="font-title text-title-md text-secondary">Contact</h3>
            <p className="text-body-sm text-secondary-container">Bharuch, Gujarat, India</p>
            <p className="text-body-sm text-secondary-container tabular-nums">
              +91 98XXX XXXXX (Placeholder)
            </p>
            <p className="text-body-sm text-secondary-container">
              Mon–Sun: 8 AM – 9:30 PM (Placeholder)
            </p>
            <button
              type="button"
              onClick={() => navigate('/contact')}
              className="text-left text-body-sm text-secondary hover:underline cursor-pointer pt-1"
            >
              Visit &amp; Message Us →
            </button>
          </div>
        </div>

        <div className="pt-6 text-center">
          <p className="text-body-sm text-secondary-container">
            © 2026 Kanan Bakery. All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
