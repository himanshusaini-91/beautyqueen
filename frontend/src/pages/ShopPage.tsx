import { useEffect, useMemo, useRef, useState } from 'react';
import { FREE_SHIPPING_THRESHOLD, formatINR } from '../lib/format';
import type { CartState, Product } from '../types';
import {
  ArrowRightIcon,
  BagIcon,
  MinusIcon,
  PlusIcon,
  SearchIcon,
  TruckIcon,
} from '../components/Icons';
import { ProductCard } from '../components/ProductCard';

const CATEGORIES = ['All', 'Serums', 'Moisturizers', 'Face Oils', 'Mists'] as const;

interface ShopPageProps {
  products: Product[];
  cart: CartState;
  onAddToBag: (product: Product) => void;
  onUpdateQuantity: (productId: string, quantity: number) => void;
  addingProductId: string | null;
  focusSearch?: boolean;
  focusBag?: boolean;
}

export function ShopPage({
  products,
  cart,
  onAddToBag,
  onUpdateQuantity,
  addingProductId,
  focusSearch,
  focusBag,
}: ShopPageProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<'featured' | 'low' | 'high'>('featured');

  const searchInputRef = useRef<HTMLInputElement>(null);
  const bagAsideRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (focusSearch && searchInputRef.current) {
      requestAnimationFrame(() => {
        searchInputRef.current?.focus();
        searchInputRef.current?.scrollIntoView({
          behavior: 'smooth',
          block: 'center',
        });
      });
    } else if (focusBag && bagAsideRef.current) {
      requestAnimationFrame(() => {
        bagAsideRef.current?.scrollIntoView({
          behavior: 'smooth',
          block: 'start',
        });
      });
    }
  }, [focusSearch, focusBag]);

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    const list = products.filter((product) => {
      const matchesCategory =
        selectedCategory === 'All' || product.category === selectedCategory;
      const matchesSearch =
        !query ||
        product.name.toLowerCase().includes(query) ||
        product.subtitle.toLowerCase().includes(query) ||
        product.category.toLowerCase().includes(query) ||
        product.description.toLowerCase().includes(query);
      return matchesCategory && matchesSearch;
    });

    if (sortBy === 'low') {
      return [...list].sort((a, b) => a.price - b.price);
    }
    if (sortBy === 'high') {
      return [...list].sort((a, b) => b.price - a.price);
    }
    return [...list].sort((a, b) => a.sortOrder - b.sortOrder);
  }, [products, selectedCategory, searchQuery, sortBy]);

  const clearFilters = () => {
    setSelectedCategory('All');
    setSearchQuery('');
    setSortBy('featured');
  };

  return (
    <main>
      {/* Page Header Banner */}
      <section className="bg-cream border-b border-edge py-9 sm:py-11">
        <div className="bq-container">
          <p className="bq-eyebrow">THE BEAUTY EDIT</p>
          <h1 className="bq-page-title mt-2.5 text-plum">Shop skincare</h1>
          <p className="mt-3 max-w-[520px] text-base leading-[1.65] text-muted">
            From first cleanse to finishing mist, find the everyday essentials
            that feel like you.
          </p>
        </div>
      </section>

      {/* Main 2-Column Layout */}
      <section className="py-8 sm:py-10">
        <div className="bq-container grid gap-8 lg:grid-cols-[minmax(0,1fr)_350px] xl:grid-cols-[minmax(0,1fr)_380px] items-start">
          {/* Catalog */}
          <section aria-labelledby="catalog-heading">
            <h2
              id="catalog-heading"
              className="font-display text-4xl font-semibold text-plum"
            >
              Explore the collection
            </h2>

            {/* Category Filter Pills */}
            <div
              role="group"
              aria-label="Filter by category"
              className="mt-5 flex flex-wrap items-center gap-2.5"
            >
              {CATEGORIES.map((category) => {
                const active = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setSelectedCategory(category)}
                    className={`rounded-full border px-4 py-2 text-sm font-medium transition-colors ${
                      active
                        ? 'bg-plum border-plum text-white'
                        : 'border-edge bg-paper text-plum hover:bg-wash'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>

            {/* Search & Sort Row */}
            <div className="mt-5 flex flex-col sm:flex-row gap-3">
              <div className="relative flex-1">
                <SearchIcon
                  size={18}
                  className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-muted"
                />
                <input
                  ref={searchInputRef}
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search skincare"
                  aria-label="Search skincare"
                  className="min-h-12 w-full rounded-lg border border-edge bg-white pr-4 pl-10 text-sm text-ink placeholder:text-muted focus:border-plum focus:outline-none focus-visible:ring-1 focus-visible:ring-plum"
                />
              </div>

              <select
                value={sortBy}
                onChange={(e) =>
                  setSortBy(e.target.value as 'featured' | 'low' | 'high')
                }
                aria-label="Sort products"
                className="min-h-12 rounded-lg border border-edge bg-white px-4 text-sm text-ink focus:border-plum focus:outline-none focus-visible:ring-1 focus-visible:ring-plum sm:min-w-[190px]"
              >
                <option value="featured">Featured</option>
                <option value="low">Price: low to high</option>
                <option value="high">Price: high to low</option>
              </select>
            </div>

            {/* Live Count */}
            <p aria-live="polite" className="mt-5 text-sm text-muted">
              {filteredProducts.length}{' '}
              {filteredProducts.length === 1 ? 'product' : 'products'}
            </p>

            {/* Product Grid or Empty State */}
            {filteredProducts.length === 0 ? (
              <div className="mt-5 rounded-xl bg-wash p-6 text-center sm:text-left">
                <p className="text-base text-plum font-medium">
                  No products match your search.
                </p>
                <button
                  type="button"
                  onClick={clearFilters}
                  className="bq-underline-link mt-2 text-sm font-medium text-plum"
                >
                  Clear filters
                </button>
              </div>
            ) : (
              <div className="mt-5 grid grid-cols-2 xl:grid-cols-3 gap-x-4 md:gap-x-5 gap-y-7">
                {filteredProducts.map((product) => (
                  <ProductCard
                    key={product.slug}
                    product={product}
                    onAdd={onAddToBag}
                    adding={addingProductId === (product._id || product.slug)}
                  />
                ))}
              </div>
            )}
          </section>

          {/* Sticky Bag Sidebar */}
          <aside
            ref={bagAsideRef}
            aria-labelledby="bag-heading"
            className="lg:sticky lg:top-6 scroll-mt-6 rounded-2xl border border-edge bg-paper p-5 sm:p-6"
          >
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5 text-plum">
                <BagIcon size={22} />
                <h2
                  id="bag-heading"
                  className="font-display text-4xl leading-none font-semibold"
                >
                  Your bag
                </h2>
              </div>
              <span className="rounded-full bg-wash px-3 py-1 text-xs font-bold tabular-nums text-plum">
                {cart.itemCount} {cart.itemCount === 1 ? 'item' : 'items'}
              </span>
            </div>

            {/* Shipping Progress Banner */}
            <div className="mt-5 flex items-center gap-2.5 rounded-lg bg-wash p-3 text-sm text-plum">
              <TruckIcon size={18} className="shrink-0 text-berry" />
              <span>
                {cart.subtotal >= FREE_SHIPPING_THRESHOLD
                  ? 'Your order ships free.'
                  : `You’re ${formatINR(FREE_SHIPPING_THRESHOLD - cart.subtotal)} away from free shipping.`}
              </span>
            </div>

            {/* Items */}
            {cart.items.length === 0 ? (
              <div className="py-7 text-sm text-muted border-b border-edge">
                Your bag is empty. Add a favorite to get started.
              </div>
            ) : (
              <ul className="mt-4 divide-y divide-edge border-b border-edge">
                {cart.items.map((item) => (
                  <li key={item.productId} className="flex gap-3.5 py-4">
                    <div
                      className="h-[62px] w-[62px] shrink-0 overflow-hidden rounded-lg"
                      style={{ backgroundColor: item.placeholderColor }}
                    >
                      <img
                        src={item.image}
                        alt={item.name}
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-start justify-between gap-2">
                        <p className="font-display text-xl leading-tight font-semibold text-plum">
                          {item.name}
                        </p>
                        <span className="shrink-0 text-sm font-medium tabular-nums text-plum">
                          {formatINR(item.price * item.quantity)}
                        </span>
                      </div>

                      <div className="mt-2.5 inline-flex items-center rounded-full border border-edge bg-paper">
                        <button
                          type="button"
                          onClick={() =>
                            onUpdateQuantity(item.productId, item.quantity - 1)
                          }
                          aria-label={`Decrease ${item.name} quantity`}
                          className="inline-flex h-8 w-8 items-center justify-center rounded-full text-plum hover:bg-wash transition-colors"
                        >
                          <MinusIcon size={14} />
                        </button>
                        <span className="min-w-7 text-center text-sm font-medium tabular-nums text-plum">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            onUpdateQuantity(item.productId, item.quantity + 1)
                          }
                          aria-label={`Increase ${item.name} quantity`}
                          className="inline-flex h-8 w-8 items-center justify-center rounded-full text-plum hover:bg-wash transition-colors"
                        >
                          <PlusIcon size={14} />
                        </button>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            )}

            {/* Totals */}
            <dl className="mt-5 space-y-2.5 text-sm">
              <div className="flex items-center justify-between text-muted">
                <dt>Subtotal</dt>
                <dd className="tabular-nums text-plum font-medium">
                  {formatINR(cart.subtotal)}
                </dd>
              </div>
              <div className="flex items-center justify-between text-muted">
                <dt>Shipping</dt>
                <dd className="tabular-nums text-plum font-medium">
                  {cart.items.length === 0
                    ? '—'
                    : cart.shippingFee === 0
                      ? 'Complimentary'
                      : formatINR(cart.shippingFee)}
                </dd>
              </div>
              <div className="flex items-center justify-between border-t border-edge pt-4 text-base font-bold text-plum">
                <dt>Total</dt>
                <dd className="tabular-nums">{formatINR(cart.total)}</dd>
              </div>
            </dl>

            {cart.items.length > 0 ? (
              <a
                href="#/payment"
                className="mt-5 inline-flex min-h-12 w-full items-center justify-center gap-2.5 rounded-full bg-plum px-6 py-3 text-[15px] font-medium text-white transition-colors hover:bg-berry"
              >
                <span>Continue to payment</span>
                <ArrowRightIcon size={18} />
              </a>
            ) : (
              <p className="mt-5 text-center text-sm text-muted">
                Add an item to unlock checkout.
              </p>
            )}
          </aside>
        </div>
      </section>
    </main>
  );
}
