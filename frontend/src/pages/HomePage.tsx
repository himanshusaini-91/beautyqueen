import { useEffect, useState } from 'react';
import type { Product, Treatment } from '../types';
import {
  ArrowRightIcon,
  HeartIcon,
  MinusIcon,
  SparkleIcon,
  TruckIcon,
} from '../components/Icons';
import { ProductCard } from '../components/ProductCard';

interface HomePageProps {
  products: Product[];
  treatments: Treatment[];
  onAddToBag: (product: Product) => void;
  addingProductId: string | null;
  scrollToTreatments?: boolean;
}

export function HomePage({
  products,
  treatments,
  onAddToBag,
  addingProductId,
  scrollToTreatments,
}: HomePageProps) {
  const [treatmentsOpen, setTreatmentsOpen] = useState(Boolean(scrollToTreatments));

  useEffect(() => {
    if (scrollToTreatments) {
      setTreatmentsOpen(true);
      const el = document.getElementById('treatments');
      if (el) {
        requestAnimationFrame(() => {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        });
      }
    }
  }, [scrollToTreatments]);

  return (
    <main>
      {/* Hero Section */}
      <section className="bg-cream">
        <div className="bq-container grid md:grid-cols-[47%_53%] items-stretch !px-0 md:!pl-[5.55%] lg:!pl-[5.55%] md:!pr-0">
          <div className="px-5 sm:px-10 md:px-0 md:pr-10 lg:pr-14 py-12 md:py-16 xl:py-20 flex flex-col justify-center">
            <div className="bq-eyebrow inline-flex items-center gap-2">
              <SparkleIcon size={17} className="text-berry shrink-0" />
              <span>THE BEAUTY OF BEING YOU</span>
            </div>

            <h1 className="bq-hero-title mt-5 text-plum">
              Beauty, in <br />
              <em className="italic text-berry font-medium">your element.</em>
            </h1>

            <p className="mt-6 max-w-[365px] text-base leading-[1.65] text-muted">
              Thoughtful skincare and restorative treatments for the moments you
              make for yourself.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-6">
              <a
                href="#/shop"
                className="inline-flex min-h-12 items-center gap-3 rounded-full bg-plum px-6 py-3 text-[15px] font-medium text-white transition-colors hover:bg-berry"
              >
                <span>Shop skincare</span>
                <ArrowRightIcon size={18} />
              </a>
              <a
                href="#/treatments"
                className="bq-underline-link text-[15px] font-medium text-plum"
              >
                Explore treatments
              </a>
            </div>
          </div>

          <div
            className="relative min-h-[330px] md:min-h-[510px] xl:min-h-[535px] w-full overflow-hidden"
            style={{ backgroundColor: 'rgb(176, 133, 116)' }}
          >
            <img
              src="/images/hero.webp"
              alt="Portrait of a woman with glowing natural skin"
              className="h-full w-full object-cover object-[58%_44%]"
            />
          </div>
        </div>
      </section>

      {/* Value Proposition Strip */}
      <section
        aria-label="The BeautyQueen difference"
        className="bg-wash border-b border-edge"
      >
        <div className="bq-container grid md:grid-cols-3 md:divide-x divide-edge py-2 md:py-5">
          <div className="flex items-center gap-3.5 py-3.5 md:py-1 md:pr-6">
            <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-edge text-berry">
              <SparkleIcon size={18} />
            </span>
            <div>
              <p className="text-[15px] font-semibold text-plum">
                Thoughtfully formulated
              </p>
              <p className="text-sm text-muted">
                Skincare made for real routines
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3.5 py-3.5 md:py-1 md:px-7">
            <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-edge text-berry">
              <HeartIcon size={18} />
            </span>
            <div>
              <p className="text-[15px] font-semibold text-plum">
                Beauty for everyone
              </p>
              <p className="text-sm text-muted">Care for every kind of skin</p>
            </div>
          </div>

          <div className="flex items-center gap-3.5 py-3.5 md:py-1 md:pl-7">
            <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-edge text-berry">
              <TruckIcon size={18} />
            </span>
            <div>
              <p className="text-[15px] font-semibold text-plum">
                Complimentary shipping
              </p>
              <p className="text-sm text-muted">On orders ₹6,000 and over</p>
            </div>
          </div>
        </div>
      </section>

      {/* Everyday Favorites Section */}
      <section aria-labelledby="everyday" className="py-12 lg:py-[58px]">
        <div className="bq-container">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <p className="bq-eyebrow">THE BEAUTY EDIT</p>
              <h2
                id="everyday"
                className="bq-section-title mt-2.5 text-5xl sm:text-[58px] text-plum"
              >
                Everyday favorites
              </h2>
            </div>

            <a
              href="#/shop"
              className="bq-underline-link inline-flex items-center gap-2 text-[15px] font-medium text-plum shrink-0"
            >
              <span>Shop all skincare</span>
              <ArrowRightIcon size={16} />
            </a>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-4 gap-y-6 lg:gap-5">
            {products.map((product) => (
              <ProductCard
                key={product.slug}
                product={product}
                onAdd={onAddToBag}
                adding={addingProductId === (product._id || product.slug)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* The Beauty Studio Section */}
      <section
        id="treatments"
        aria-labelledby="studio-heading"
        className="scroll-mt-5 pb-12 lg:pb-20"
      >
        <div className="bq-container">
          <div className="rounded-2xl bg-wash overflow-hidden grid md:grid-cols-[46%_54%]">
            <div className="p-7 sm:p-12 self-center">
              <p className="bq-eyebrow">THE BEAUTY STUDIO</p>
              <h2
                id="studio-heading"
                className="bq-section-title mt-3 text-5xl sm:text-[58px] text-plum"
              >
                A moment for you
              </h2>
              <p className="mt-5 max-w-[420px] text-base leading-[1.65] text-muted">
                Take a breath and settle in. Discover gentle facial massages and
                personalized treatments designed around how you want to feel.
              </p>

              <button
                type="button"
                aria-expanded={treatmentsOpen}
                aria-controls="service-list"
                onClick={() => setTreatmentsOpen((prev) => !prev)}
                className="mt-7 inline-flex items-center gap-2.5 text-[15px] font-semibold text-plum hover:text-berry transition-colors"
              >
                <span className="bq-underline-link">
                  {treatmentsOpen ? 'Hide treatments' : 'View treatments'}
                </span>
                {treatmentsOpen ? (
                  <MinusIcon size={16} />
                ) : (
                  <ArrowRightIcon size={16} />
                )}
              </button>

              {treatmentsOpen && (
                <dl
                  id="service-list"
                  className="mt-6 border-t border-edge divide-y divide-edge"
                >
                  {treatments.map((treatment) => (
                    <div key={treatment.slug} className="py-4">
                      <dt className="flex flex-wrap items-baseline justify-between gap-2 text-[15px] font-semibold text-plum">
                        <span>
                          {treatment.name} · {treatment.duration}
                        </span>
                      </dt>
                      <dd className="mt-1 text-sm text-muted">
                        {treatment.description}
                      </dd>
                    </div>
                  ))}
                </dl>
              )}
            </div>

            <div
              className="relative min-h-[260px] md:min-h-[360px] w-full overflow-hidden"
              style={{ backgroundColor: 'rgb(227, 211, 190)' }}
            >
              <img
                src="/images/spa.webp"
                alt="Client enjoying a gentle facial massage in The Beauty Studio"
                className="h-full w-full object-cover object-[55%_50%]"
              />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
