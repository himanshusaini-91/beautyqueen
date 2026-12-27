import type { RouteKey } from '../types';
import { BagIcon, BrandFlowerIcon, SearchIcon, SparkleIcon } from './Icons';

interface HeaderProps {
  route: RouteKey;
  itemCount: number;
}

export function Header({ route, itemCount }: HeaderProps) {
  const isHome = route === 'home';
  const isShop =
    route === 'shop' || route === 'shop-search' || route === 'shop-bag';
  const isTreatments = route === 'treatments';

  const navLinkClass = (active: boolean) =>
    `relative py-4 text-[15px] transition-colors ${
      active
        ? 'font-semibold text-plum after:absolute after:right-0 after:bottom-2 md:after:bottom-4 after:left-0 after:h-[1px] after:bg-berry'
        : 'text-muted hover:text-berry'
    }`;

  return (
    <header className="sticky top-0 z-10 bg-paper">
      <div className="bg-plum text-white min-h-9 flex items-center justify-center gap-2 px-4 py-1.5 text-sm font-medium">
        <SparkleIcon size={15} className="shrink-0" />
        <span>Complimentary shipping on orders ₹6,000+</span>
      </div>

      <div className="border-b border-edge bg-paper">
        <div className="bq-container min-h-[76px] grid grid-cols-[1fr_auto] md:grid-cols-[1fr_auto_1fr] items-center gap-4">
          <a
            href="#/"
            aria-label="BeautyQueen home"
            className="inline-flex items-center gap-2.5 text-plum hover:opacity-90 transition-opacity justify-self-start"
          >
            <BrandFlowerIcon size={29} className="text-plum shrink-0" />
            <span className="bq-wordmark text-[32px] sm:text-[35px]">
              BeautyQueen<span className="text-berry">.</span>
            </span>
          </a>

          <nav
            aria-label="Main navigation"
            className="hidden md:flex items-center gap-8 justify-self-center"
          >
            <a
              href="#/"
              aria-current={isHome ? 'page' : undefined}
              className={navLinkClass(isHome)}
            >
              Home
            </a>
            <a
              href="#/shop"
              aria-current={isShop ? 'page' : undefined}
              className={navLinkClass(isShop)}
            >
              Shop
            </a>
            <a
              href="#/treatments"
              aria-current={isTreatments ? 'page' : undefined}
              className={navLinkClass(isTreatments)}
            >
              Treatments
            </a>
          </nav>

          <div className="flex items-center gap-1 justify-self-end">
            <a
              href="#/shop/search"
              aria-label="Search products"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full text-plum hover:bg-wash transition-colors"
            >
              <SearchIcon size={20} />
            </a>
            <a
              href="#/shop/bag"
              aria-label={`Shopping bag, ${itemCount} ${itemCount === 1 ? 'item' : 'items'}`}
              className="inline-flex items-center gap-1.5 rounded-full pl-2.5 pr-1.5 h-11 text-plum hover:bg-wash transition-colors"
            >
              <BagIcon size={22} />
              <span className="inline-flex min-h-6 min-w-6 items-center justify-center rounded-full bg-wash px-1.5 text-xs font-bold tabular-nums text-plum">
                {itemCount}
              </span>
            </a>
          </div>
        </div>

        <nav
          aria-label="Mobile navigation"
          className="md:hidden border-t border-edge/60 flex items-center justify-center gap-7"
        >
          <a
            href="#/"
            aria-current={isHome ? 'page' : undefined}
            className={navLinkClass(isHome)}
          >
            Home
          </a>
          <a
            href="#/shop"
            aria-current={isShop ? 'page' : undefined}
            className={navLinkClass(isShop)}
          >
            Shop
          </a>
          <a
            href="#/treatments"
            aria-current={isTreatments ? 'page' : undefined}
            className={navLinkClass(isTreatments)}
          >
            Treatments
          </a>
        </nav>
      </div>
    </header>
  );
}
