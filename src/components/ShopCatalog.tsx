import { useEffect, useMemo, useState } from 'preact/hooks';
import { Plus, Check } from 'lucide-preact';
import { CATEGORIES, type CategorySlug } from '../data/categories';
import { formatPrice, type Product } from '../data/products';
import { addItemToCart } from '../lib/cart';
import { trackEvent } from '../lib/analytics';

interface ShopCatalogProps {
  products: Product[];
}

type SortMode = 'featured' | 'price-asc' | 'price-desc';

export default function ShopCatalog({ products }: ShopCatalogProps) {
  const [selectedCategory, setSelectedCategory] = useState<'all' | CategorySlug>('all');
  const [sortMode, setSortMode] = useState<SortMode>('featured');
  const [justAddedId, setJustAddedId] = useState<string | null>(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const params = new URLSearchParams(window.location.search);
    const cat = params.get('category') as CategorySlug | null;
    if (cat && CATEGORIES.some((c) => c.slug === cat)) {
      setSelectedCategory(cat);
    }
  }, []);

  const handleSelectCategory = (cat: 'all' | CategorySlug) => {
    setSelectedCategory(cat);
    if (typeof window !== 'undefined') {
      const url = new URL(window.location.href);
      if (cat === 'all') {
        url.searchParams.delete('category');
      } else {
        url.searchParams.set('category', cat);
      }
      window.history.replaceState({}, '', url.toString());
    }
  };

  const filteredProducts = useMemo(() => {
    const base =
      selectedCategory === 'all'
        ? products
        : products.filter((p) => p.category === selectedCategory);

    if (sortMode === 'price-asc') {
      return [...base].sort((a, b) => a.price - b.price);
    }
    if (sortMode === 'price-desc') {
      return [...base].sort((a, b) => b.price - a.price);
    }
    return base;
  }, [products, selectedCategory, sortMode]);

  const handleQuickAdd = (product: Product) => {
    const defaultVariant = product.variants?.options[0]?.name;
    addItemToCart(product.id, 1, defaultVariant);
    trackEvent('add_to_cart', { productId: product.id, source: 'shop_grid' });
    setJustAddedId(product.id);
    setTimeout(() => {
      setJustAddedId((curr) => (curr === product.id ? null : curr));
    }, 1400);
  };

  return (
    <div>
      {/* Filter & Sort Controls */}
      <div class="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div class="no-scrollbar flex items-center gap-2 overflow-x-auto pb-1">
          <button
            type="button"
            onClick={() => handleSelectCategory('all')}
            class={`shrink-0 rounded-full px-4 py-2 text-xs font-semibold transition sm:text-sm ${
              selectedCategory === 'all'
                ? 'bg-rose text-white shadow-sm'
                : 'border border-dusty-pink/35 bg-white text-plum hover:bg-lavender/50'
            }`}
          >
            All ({products.length})
          </button>
          {CATEGORIES.map((cat) => (
            <button
              key={cat.slug}
              type="button"
              onClick={() => handleSelectCategory(cat.slug)}
              class={`shrink-0 rounded-full px-4 py-2 text-xs font-semibold transition sm:text-sm ${
                selectedCategory === cat.slug
                  ? 'bg-rose text-white shadow-sm'
                  : 'border border-dusty-pink/35 bg-white text-plum hover:bg-lavender/50'
              }`}
            >
              {cat.shortLabel}
            </button>
          ))}
        </div>

        <div class="flex items-center justify-between gap-2 sm:justify-end">
          <span class="text-xs text-plum-muted">
            {filteredProducts.length} items
          </span>
          <select
            aria-label="Sort products"
            value={sortMode}
            onChange={(e) =>
              setSortMode((e.currentTarget.value as SortMode) || 'featured')
            }
            class="rounded-full border border-dusty-pink/35 bg-white px-3.5 py-1.5 text-xs font-semibold text-plum focus:outline-none focus:ring-2 focus:ring-rose"
          >
            <option value="featured">Sort: Featured</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
          </select>
        </div>
      </div>

      {/* Product Grid */}
      <div class="grid grid-cols-2 gap-3.5 sm:grid-cols-3 sm:gap-5 lg:grid-cols-4">
        {filteredProducts.map((product) => {
          const isAdded = justAddedId === product.id;
          return (
            <article
              key={product.id}
              class="group flex flex-col overflow-hidden rounded-3xl border border-dusty-pink/25 bg-white p-2.5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-card"
            >
              <a
                href={`/product/${product.slug}`}
                class="relative aspect-square overflow-hidden rounded-2xl bg-cream"
              >
                <img
                  src={product.images[0]}
                  alt={product.name}
                  loading="lazy"
                  class="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                />
                <span class="absolute left-2 top-2 rounded-full bg-white/90 px-2.5 py-0.5 text-[10px] font-semibold text-plum shadow-sm">
                  {product.prepTime}
                </span>
              </a>

              <div class="flex flex-1 flex-col justify-between px-1 pb-1 pt-2.5">
                <div>
                  <a
                    href={`/product/${product.slug}`}
                    class="block text-sm font-bold leading-snug text-plum hover:text-rose"
                  >
                    {product.name}
                  </a>
                  <p class="mt-1 line-clamp-2 text-xs text-plum-muted">
                    {product.shortDescription}
                  </p>
                </div>

                <div class="mt-3 flex items-center justify-between gap-2">
                  <div>
                    <span class="block text-[10px] font-medium uppercase tracking-wide text-plum-muted">
                      Est. from
                    </span>
                    <span class="text-sm font-bold text-plum">
                      {formatPrice(product.price)}
                    </span>
                  </div>

                  <button
                    type="button"
                    disabled={product.availability === 'unavailable'}
                    onClick={() => handleQuickAdd(product)}
                    aria-label={`Add ${product.name} to cart`}
                    class={`inline-flex h-9 items-center gap-1 rounded-full px-3 text-xs font-semibold transition ${
                      isAdded
                        ? 'bg-whatsapp text-white'
                        : 'bg-rose/10 text-rose hover:bg-rose hover:text-white'
                    }`}
                  >
                    {isAdded ? (
                      <>
                        <Check class="h-3.5 w-3.5" /> Added
                      </>
                    ) : (
                      <>
                        <Plus class="h-3.5 w-3.5" /> Add
                      </>
                    )}
                  </button>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
