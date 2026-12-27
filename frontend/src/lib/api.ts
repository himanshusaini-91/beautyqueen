import type {
  CartState,
  CreateOrderPayload,
  OrderConfirmation,
  Product,
  Treatment,
} from '../types';

const API_BASE = (import.meta.env.VITE_API_URL || '').replace(/\/$/, '');
const SESSION_KEY = 'beautyqueen_session_id';

export function getSessionId(): string {
  let id = localStorage.getItem(SESSION_KEY);
  if (!id) {
    id =
      typeof crypto !== 'undefined' && 'randomUUID' in crypto
        ? crypto.randomUUID()
        : `bq-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
    localStorage.setItem(SESSION_KEY, id);
  }
  return id;
}

async function request<T>(path: string, init: RequestInit = {}): Promise<T> {
  const res = await fetch(`${API_BASE}${path}`, {
    ...init,
    headers: {
      'Content-Type': 'application/json',
      'x-session-id': getSessionId(),
      ...(init.headers || {}),
    },
  });

  if (!res.ok) {
    let message = `Request failed (${res.status})`;
    try {
      const body = await res.json();
      if (Array.isArray(body.message)) {
        message = body.message.join(', ');
      } else if (body.message) {
        message = String(body.message);
      }
    } catch {
      // ignore json parse error
    }
    throw new Error(message);
  }

  return res.json() as Promise<T>;
}

export const api = {
  getProducts(params: { category?: string; search?: string; sort?: string } = {}) {
    const query = new URLSearchParams();
    if (params.category && params.category !== 'All') {
      query.set('category', params.category);
    }
    if (params.search && params.search.trim()) {
      query.set('search', params.search.trim());
    }
    if (params.sort && params.sort !== 'featured') {
      query.set('sort', params.sort);
    }
    const qs = query.toString();
    return request<Product[]>(`/api/products${qs ? `?${qs}` : ''}`);
  },

  getTreatments() {
    return request<Treatment[]>('/api/treatments');
  },

  getCart() {
    return request<CartState>('/api/cart');
  },

  addToCart(productId: string, quantity = 1) {
    return request<CartState>('/api/cart/items', {
      method: 'POST',
      body: JSON.stringify({ productId, quantity }),
    });
  },

  updateCartQuantity(productId: string, quantity: number) {
    return request<CartState>(`/api/cart/items/${encodeURIComponent(productId)}`, {
      method: 'PATCH',
      body: JSON.stringify({ quantity }),
    });
  },

  removeFromCart(productId: string) {
    return request<CartState>(`/api/cart/items/${encodeURIComponent(productId)}`, {
      method: 'DELETE',
    });
  },

  createOrder(payload: CreateOrderPayload) {
    return request<OrderConfirmation>('/api/orders', {
      method: 'POST',
      body: JSON.stringify(payload),
    });
  },
};
