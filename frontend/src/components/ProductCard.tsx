import { formatINR } from '../lib/format';
import type { Product } from '../types';
import { PlusIcon } from './Icons';

interface ProductCardProps {
  product: Product;
  onAdd: (product: Product) => void;
  adding?: boolean;
}

export function ProductCard({ product, onAdd, adding }: ProductCardProps) {
  return (
    <article className="group flex flex-col">
      <div
        className="relative aspect-[1.1] w-full overflow-hidden rounded-xl"
        style={{ backgroundColor: product.placeholderColor }}
      >
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
        />

        {product.badge && (
          <span className="absolute top-3 left-3 rounded-full bg-paper px-3 py-1 text-xs font-bold tracking-[0.08em] text-plum uppercase">
            {product.badge}
          </span>
        )}

        <button
          type="button"
          disabled={adding}
          onClick={() => onAdd(product)}
          aria-label={`Add ${product.name} to bag`}
          className="absolute right-3 bottom-3 inline-flex h-11 w-11 items-center justify-center rounded-full bg-paper text-plum shadow-sm transition-colors hover:bg-plum hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-plum disabled:opacity-60"
        >
          <PlusIcon size={18} />
        </button>
      </div>

      <div className="mt-3.5 flex items-baseline justify-between gap-3">
        <h3 className="font-display text-[26px] leading-tight font-semibold text-plum">
          {product.name}
        </h3>
        <span className="shrink-0 text-[15px] font-medium tabular-nums text-plum">
          {formatINR(product.price)}
        </span>
      </div>
      <p className="mt-0.5 text-sm text-muted">{product.subtitle}</p>
    </article>
  );
}
