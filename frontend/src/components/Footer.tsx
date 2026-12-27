import { BrandFlowerIcon } from './Icons';

export function Footer() {
  return (
    <footer className="bg-wash border-t border-edge py-7 mt-auto">
      <div className="bq-container flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4">
          <a
            href="#/"
            aria-label="BeautyQueen home"
            className="inline-flex items-center gap-2 text-plum"
          >
            <BrandFlowerIcon size={22} />
            <span className="bq-wordmark text-[26px]">
              BeautyQueen<span className="text-berry">.</span>
            </span>
          </a>
          <span className="text-sm text-muted">
            Thoughtful beauty, at your own pace.
          </span>
        </div>

        <nav
          aria-label="Footer navigation"
          className="flex items-center gap-6 text-sm text-plum"
        >
          <a href="#/shop" className="bq-underline-link">
            Shop
          </a>
          <a href="#/treatments" className="bq-underline-link">
            Treatments
          </a>
          <a href="#/shop/bag" className="bq-underline-link">
            Your bag
          </a>
        </nav>

        <p className="text-sm text-muted">© 2026 BeautyQueen</p>
      </div>
    </footer>
  );
}
