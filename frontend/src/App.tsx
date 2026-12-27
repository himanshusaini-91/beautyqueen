import { useCallback, useEffect, useRef, useState } from 'react';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Toast } from './components/Toast';
import { api } from './lib/api';
import {
  DEFAULT_PRODUCTS,
  DEFAULT_TREATMENTS,
  computeCartState,
  createDefaultCart,
} from './lib/catalog';
import { FREE_SHIPPING_THRESHOLD } from './lib/format';
import { HomePage } from './pages/HomePage';
import { PaymentPage } from './pages/PaymentPage';
import { ShopPage } from './pages/ShopPage';
import type { CartState, Product, RouteKey, Treatment } from './types';

const EMPTY_CART: CartState = {
  sessionId: '',
  items: [],
  itemCount: 0,
  subtotal: 0,
  shippingFee: 0,
  total: 0,
  freeShippingThreshold: FREE_SHIPPING_THRESHOLD,
  freeShippingRemaining: FREE_SHIPPING_THRESHOLD,
  qualifiesForFreeShipping: false,
};

function parseRoute(hash: string): RouteKey {
  const normalized = hash.replace(/^#/, '') || '/';
  switch (normalized) {
    case '/treatments':
      return 'treatments';
    case '/shop':
      return 'shop';
    case '/shop/search':
      return 'shop-search';
    case '/shop/bag':
      return 'shop-bag';
    case '/payment':
      return 'payment';
    default:
      return 'home';
  }
}

export function App() {
  const [route, setRoute] = useState<RouteKey>(() =>
    parseRoute(window.location.hash),
  );
  const [products, setProducts] = useState<Product[]>(DEFAULT_PRODUCTS);
  const [treatments, setTreatments] = useState<Treatment[]>(DEFAULT_TREATMENTS);
  const [cart, setCart] = useState<CartState>(() => createDefaultCart());
  const [addingProductId, setAddingProductId] = useState<string | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const showToast = useCallback((message: string) => {
    setToastMessage(message);
    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage(null);
    }, 3500);
  }, []);

  useEffect(() => {
    const onHashChange = () => {
      const next = parseRoute(window.location.hash);
      setRoute(next);
      if (next === 'home' || next === 'shop' || next === 'payment') {
        window.scrollTo({ top: 0, behavior: 'auto' });
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    if (route === 'shop' || route === 'shop-search' || route === 'shop-bag') {
      document.title = 'Shop & Bag | BeautyQueen';
    } else if (route === 'payment') {
      document.title = 'Payment | BeautyQueen';
    } else {
      document.title = 'Thoughtful Skincare & Treatments | BeautyQueen';
    }
  }, [route]);

  useEffect(() => {
    let active = true;

    async function loadInitialData() {
      const [productsRes, treatmentsRes, cartRes] = await Promise.allSettled([
        api.getProducts(),
        api.getTreatments(),
        api.getCart(),
      ]);

      if (!active) return;

      if (
        productsRes.status === 'fulfilled' &&
        Array.isArray(productsRes.value) &&
        productsRes.value.length > 0
      ) {
        setProducts(productsRes.value);
      }

      if (
        treatmentsRes.status === 'fulfilled' &&
        Array.isArray(treatmentsRes.value) &&
        treatmentsRes.value.length > 0
      ) {
        setTreatments(treatmentsRes.value);
      }

      if (cartRes.status === 'fulfilled' && cartRes.value) {
        setCart(cartRes.value);
      }
    }

    loadInitialData();
    return () => {
      active = false;
    };
  }, []);

  const handleAddToBag = async (product: Product) => {
    const id = product._id || product.slug;
    setAddingProductId(id);
    try {
      const updated = await api.addToCart(id, 1);
      setCart(updated);
      showToast(`${product.name} added to your bag.`);
    } catch {
      // Fallback to instant local cart update when MongoDB API isn't connected
      setCart((prev) => {
        const existing = prev.items.find(
          (item) => item.productId === id || item.slug === product.slug,
        );
        const nextItems = existing
          ? prev.items.map((item) =>
              item.productId === id || item.slug === product.slug
                ? { ...item, quantity: item.quantity + 1 }
                : item,
            )
          : [
              ...prev.items,
              {
                productId: id,
                slug: product.slug,
                name: product.name,
                subtitle: product.subtitle,
                price: product.price,
                image: product.image,
                placeholderColor: product.placeholderColor,
                quantity: 1,
              },
            ];
        return computeCartState(nextItems, prev.sessionId);
      });
      showToast(`${product.name} added to your bag.`);
    } finally {
      setAddingProductId(null);
    }
  };

  const handleUpdateQuantity = async (productId: string, quantity: number) => {
    try {
      const updated = await api.updateCartQuantity(productId, quantity);
      setCart(updated);
    } catch {
      setCart((prev) => {
        const nextItems =
          quantity <= 0
            ? prev.items.filter(
                (item) =>
                  item.productId !== productId && item.slug !== productId,
              )
            : prev.items.map((item) =>
                item.productId === productId || item.slug === productId
                  ? { ...item, quantity }
                  : item,
              );
        return computeCartState(nextItems, prev.sessionId);
      });
    }
  };

  const handleOrderPlaced = () => {
    setCart((prev) => ({
      ...EMPTY_CART,
      sessionId: prev.sessionId,
    }));
  };

  const isShopRoute =
    route === 'shop' || route === 'shop-search' || route === 'shop-bag';

  return (
    <div className="min-h-screen flex flex-col bg-paper text-ink">
      <Header route={route} itemCount={cart.itemCount} />

      {isShopRoute ? (
        <ShopPage
          products={products}
          cart={cart}
          onAddToBag={handleAddToBag}
          onUpdateQuantity={handleUpdateQuantity}
          addingProductId={addingProductId}
          focusSearch={route === 'shop-search'}
          focusBag={route === 'shop-bag'}
        />
      ) : route === 'payment' ? (
        <PaymentPage cart={cart} onOrderPlaced={handleOrderPlaced} />
      ) : (
        <HomePage
          products={products}
          treatments={treatments}
          onAddToBag={handleAddToBag}
          addingProductId={addingProductId}
          scrollToTreatments={route === 'treatments'}
        />
      )}

      <Footer />
      <Toast message={toastMessage} onDismiss={() => setToastMessage(null)} />
    </div>
  );
}

export default App;
