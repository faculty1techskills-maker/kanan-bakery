import { BakeryImage } from '../components/BakeryImage';
import { useBakery } from '../context/BakeryContext';
import { BAKERY_IMAGES, TESTIMONIALS } from '../data/bakeryData';

const KITCHEN_VALUES = [
  {
    bgClass: 'bg-pastel-yellow',
    icon: 'oven_gen',
    filled: false,
    title: 'Freshly Baked Every Day',
    description: 'Small-batch loaves, puffs, and sponges baked fresh each morning.',
  },
  {
    bgClass: 'bg-pastel-mint',
    icon: 'eco',
    filled: false,
    title: 'Quality Ingredients',
    description: 'Trusted dairy, rich cocoa, and wholesome flour with zero shortcuts.',
  },
  {
    bgClass: 'bg-pastel-peach',
    icon: 'sentiment_very_satisfied',
    filled: false,
    title: 'Delicious Taste',
    description: 'Balanced sweetness and comforting flavours for kids and elders alike.',
  },
  {
    bgClass: 'bg-pastel-pink',
    icon: 'favorite',
    filled: true,
    title: 'Made with Love',
    description: "Every celebration box is crafted with care for your family's moments.",
  },
];

export function AboutPage() {
  const { navigate } = useBakery();

  return (
    <main className="flex-1">
      {/* Deep Cocoa Story Hero */}
      <section className="py-12 lg:py-16 bg-deep-cocoa text-on-primary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 flex flex-col items-start gap-5">
            <div className="inline-flex items-center gap-2 text-secondary">
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                storefront
              </span>
              <span className="font-label text-label-md">Our Neighbourhood Story</span>
            </div>
            <h1 className="font-display text-display-lg-mobile md:text-display-lg text-on-primary text-balance leading-tight">
              A Little Happiness in <span className="text-secondary">Every Bite!</span>
            </h1>
            <p className="font-body text-body-lg text-secondary-container text-pretty">
              Welcome to Kanan Bakery, your neighbourhood bakery in Bharuch. We believe every celebration deserves something sweet. From everyday snacks to special celebration cakes, we bring delicious flavours and happiness to every occasion.
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-1">
              <button
                type="button"
                onClick={() => navigate('/menu')}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-secondary text-on-secondary px-7 py-3 h-11 font-label shadow-md hover:-translate-y-0.5 transition-transform duration-150 cursor-pointer"
              >
                <span className="text-label-lg">Explore Our Menu</span>
              </button>
              <button
                type="button"
                onClick={() => navigate('/contact')}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-primary text-on-primary border border-secondary/50 px-7 py-3 h-11 font-label shadow-md hover:-translate-y-0.5 transition-transform duration-150 cursor-pointer"
              >
                <span className="text-label-lg">Visit Our Bakery</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-6 relative">
            <div className="relative rounded-xl overflow-hidden shadow-2xl border-4 border-primary">
              <BakeryImage
                src={BAKERY_IMAGES.aboutInterior}
                alt="Inside Kanan Bakery Bharuch"
                className="w-full h-80 sm:h-96 object-cover"
              />
              <div className="absolute bottom-4 right-4 w-24 h-24 rounded-full bg-secondary text-on-secondary shadow-xl flex flex-col items-center justify-center text-center p-2 border-4 border-deep-cocoa">
                <span
                  className="material-symbols-outlined text-title-lg"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                  aria-hidden="true"
                >
                  favorite
                </span>
                <span className="font-label text-label-sm leading-tight">Made with Love</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Four Values */}
      <section className="py-16 bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-10">
          <div className="text-center max-w-2xl mx-auto flex flex-col items-center gap-2">
            <span className="font-label text-label-md text-outline">What Guides Our Kitchen</span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-primary">
              Why Bharuch Families Love Us
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
            {KITCHEN_VALUES.map((val) => (
              <article
                key={val.title}
                className={`${val.bgClass} rounded-lg p-6 shadow-sm flex flex-col items-start gap-3`}
              >
                <div className="w-12 h-12 rounded-full bg-surface-container-lowest text-deep-cocoa flex items-center justify-center shadow-sm">
                  <span
                    className="material-symbols-outlined text-title-lg"
                    style={val.filled ? { fontVariationSettings: "'FILL' 1" } : undefined}
                    aria-hidden="true"
                  >
                    {val.icon}
                  </span>
                </div>
                <h3 className="font-title text-title-md text-deep-cocoa">{val.title}</h3>
                <p className="text-body-md text-deep-cocoa/90">{val.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials inside Dark Cocoa Rounded Showcase */}
      <section className="py-6 pb-16 bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-deep-cocoa text-on-primary rounded-xl p-6 sm:p-10 shadow-xl flex flex-col gap-8">
            <div className="text-center max-w-2xl mx-auto flex flex-col items-center gap-2">
              <span className="font-label text-label-md text-secondary">Community Love</span>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-primary">
                Sweet Words from Our Customers
              </h2>
              <p className="text-body-sm text-secondary-container">
                Sample fictional placeholder reviews
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
              {TESTIMONIALS.map((item) => (
                <article
                  key={item.author}
                  className="bg-surface-container-lowest text-on-surface rounded-lg p-6 shadow-md flex flex-col justify-between gap-4"
                >
                  <p className="text-body-md text-on-surface">
                    {item.quote.replace('Super easy WhatsApp ordering!', 'Friendly staff and easy ordering!')}
                  </p>
                  <div className="pt-3 border-t border-outline-variant/60 flex items-center justify-between">
                    <span className="font-title text-title-md text-primary">{item.author}</span>
                    <span className="text-body-sm text-outline">{item.location}</span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
