import { useCallback, useEffect, useRef, useState } from 'react';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Toast } from './components/Toast';
import { api } from './lib/api';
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
  const [products, setProducts] = useState<Product[]>([]);
  const [treatments, setTreatments] = useState<Treatment[]>([]);
  const [cart, setCart] = useState<CartState>(EMPTY_CART);
  const [addingProductId, setAddingProductId] = useState<string | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [apiError, setApiError] = useState<string | null>(null);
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
      try {
        const [productsRes, treatmentsRes, cartRes] = await Promise.all([
          api.getProducts(),
          api.getTreatments(),
          api.getCart(),
        ]);
        if (!active) return;
        setProducts(productsRes);
        setTreatments(treatmentsRes);
        setCart(cartRes);
        setApiError(null);
      } catch (err) {
        if (!active) return;
        setApiError(
          err instanceof Error
            ? err.message
            : 'Unable to reach the BeautyQueen API.',
        );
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
    } catch (err) {
      showToast(
        err instanceof Error ? err.message : 'Could not add item to bag.',
      );
    } finally {
      setAddingProductId(null);
    }
  };

  const handleUpdateQuantity = async (productId: string, quantity: number) => {
    try {
      const updated = await api.updateCartQuantity(productId, quantity);
      setCart(updated);
    } catch (err) {
      showToast(
        err instanceof Error ? err.message : 'Could not update bag quantity.',
      );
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

      {apiError && (
        <div
          role="alert"
          className="bg-wash border-b border-edge px-4 py-2.5 text-center text-sm text-plum"
        >
          Could not connect to the NestJS API ({apiError}). Make sure MongoDB
          and the backend server are running on port 4000.
        </div>
      )}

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
