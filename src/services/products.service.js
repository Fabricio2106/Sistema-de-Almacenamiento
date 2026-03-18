// ─── PRODUCTS MICROSERVICE ────────────────────────────────────────
// Encapsulates all product-related business logic.
// Other services communicate via event bus only.

import { getState, setState, useStore } from '../core/store';
import { bus } from '../core/store';

// ── Selectors ─────────────────────────────────────────────────────
export const selectProducts    = s => s.products;
export const selectCategories  = s => s.categories;

// ── Business logic helpers ────────────────────────────────────────
export function getProductStatus(p) {
  if (p.stock === 0)        return 'out';
  if (p.stock <= p.min)     return 'low';
  return 'ok';
}

export function statusLabel(s) {
  return s === 'ok' ? '✓ Normal' : s === 'low' ? '⚠ Bajo' : '✕ Agotado';
}

export function getCategoryById(categories, id) {
  return categories.find(c => c.id === id) || { name: '—', emoji: '📦' };
}

// ── Product API ───────────────────────────────────────────────────
export const ProductsAPI = {
  getAll() {
    return getState().products;
  },

  getById(id) {
    return getState().products.find(p => p.id === id);
  },

  create(data) {
    const { products } = getState();
    const newProduct = { ...data, id: Date.now() };
    setState(s => ({ products: [...s.products, newProduct] }));
    // notify other services
    if (newProduct.stock > 0) {
      bus.emit('inventory:movement', { type: 'entrada', pid: newProduct.id, qty: newProduct.stock, note: 'Stock inicial' });
    }
    bus.emit('products:created', newProduct);
    return newProduct;
  },

  update(id, data) {
    setState(s => ({
      products: s.products.map(p => p.id === id ? { ...p, ...data } : p),
    }));
    const updated = getState().products.find(p => p.id === id);
    bus.emit('inventory:movement', { type: 'ajuste', pid: id, qty: updated.stock, note: 'Edición manual' });
    bus.emit('products:updated', updated);
    return updated;
  },

  delete(id) {
    setState(s => ({ products: s.products.filter(p => p.id !== id) }));
    bus.emit('products:deleted', { id });
  },

  adjustStock(id, delta) {
    setState(s => ({
      products: s.products.map(p => p.id === id ? { ...p, stock: Math.max(0, p.stock + delta) } : p),
    }));
    bus.emit('stock:adjusted', { id });
  },

  getAlerts() {
    return getState().products.filter(p => getProductStatus(p) !== 'ok');
  },

  getStats() {
    const products = getState().products;
    return {
      total: products.length,
      ok:    products.filter(p => getProductStatus(p) === 'ok').length,
      low:   products.filter(p => getProductStatus(p) === 'low').length,
      out:   products.filter(p => getProductStatus(p) === 'out').length,
    };
  },
};

// ── Categories API ────────────────────────────────────────────────
export const CategoriesAPI = {
  getAll() { return getState().categories; },

  create(data) {
    const cat = { ...data, id: Date.now() };
    setState(s => ({ categories: [...s.categories, cat] }));
    bus.emit('categories:created', cat);
    return cat;
  },

  delete(id) {
    const hasProducts = getState().products.some(p => p.cat === id);
    if (hasProducts) throw new Error('Categoría tiene productos asignados');
    setState(s => ({ categories: s.categories.filter(c => c.id !== id) }));
    bus.emit('categories:deleted', { id });
  },
};

// ── React Hooks ───────────────────────────────────────────────────
export function useProducts() { return useStore(selectProducts); }
export function useCategories() { return useStore(selectCategories); }

export function useProductStats() {
  return useStore(s => {
    const products = s.products;
    return {
      total: products.length,
      ok:    products.filter(p => getProductStatus(p) === 'ok').length,
      low:   products.filter(p => getProductStatus(p) === 'low').length,
      out:   products.filter(p => getProductStatus(p) === 'out').length,
    };
  });
}

export function useAlerts() {
  return useStore(s => s.products.filter(p => getProductStatus(p) !== 'ok'));
}
