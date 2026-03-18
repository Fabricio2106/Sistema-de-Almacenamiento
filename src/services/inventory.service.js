// ─── INVENTORY / MOVEMENTS MICROSERVICE ──────────────────────────
// Handles all stock movements (entrada/salida/ajuste).
// Listens to bus events from Products service.

import { useEffect } from 'react';
import { getState, setState, useStore, bus } from '../core/store';
import { ProductsAPI } from './products.service';

// ── Listen to cross-service events ────────────────────────────────
bus.on('inventory:movement', ({ type, pid, qty, note }) => {
  InventoryAPI.record({ type, pid, qty, note });
});

// ── Inventory API ─────────────────────────────────────────────────
export const InventoryAPI = {
  record({ type, pid, qty, note }) {
    const entry = {
      id:   Date.now() + Math.random(),
      type,
      pid,
      qty,
      note: note || (type === 'entrada' ? 'Entrada de stock' : type === 'salida' ? 'Salida de stock' : 'Ajuste'),
      date: new Date().toISOString(),
    };
    setState(s => ({ history: [...s.history, entry] }));
    bus.emit('history:recorded', entry);
    return entry;
  },

  applyMovement({ type, pid, qty, note }) {
    const product = ProductsAPI.getById(pid);
    if (!product) throw new Error('Producto no encontrado');
    if (type === 'salida' && product.stock < qty) {
      throw new Error(`Stock insuficiente. Disponible: ${product.stock} uds`);
    }
    const delta = type === 'entrada' ? qty : -qty;
    ProductsAPI.adjustStock(pid, delta);
    return this.record({ type, pid, qty, note });
  },

  getAll() { return getState().history; },

  getByType(type) {
    return getState().history.filter(h => h.type === type);
  },

  getRecent(limit = 10) {
    return [...getState().history].reverse().slice(0, limit);
  },
};

// ── React Hook ────────────────────────────────────────────────────
export function useHistory(filter = 'all') {
  return useStore(s => {
    let items = [...s.history].reverse();
    if (filter !== 'all') items = items.filter(h => h.type === filter);
    return items;
  });
}
