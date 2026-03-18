import { useState, useEffect, useCallback } from 'react';

// ─── EVENT BUS (inter-service communication) ─────────────────────
class EventBus {
  constructor() { this._listeners = {}; }
  on(event, cb) {
    if (!this._listeners[event]) this._listeners[event] = [];
    this._listeners[event].push(cb);
    return () => this.off(event, cb);
  }
  off(event, cb) {
    if (!this._listeners[event]) return;
    this._listeners[event] = this._listeners[event].filter(l => l !== cb);
  }
  emit(event, payload) {
    (this._listeners[event] || []).forEach(cb => cb(payload));
  }
}
export const bus = new EventBus();

// ─── SEED DATA ────────────────────────────────────────────────────
const SEED_CATEGORIES = [
  { id: 1, name: 'Bebidas',   emoji: '🥤' },
  { id: 2, name: 'Snacks',    emoji: '🍿' },
  { id: 3, name: 'Lácteos',   emoji: '🥛' },
  { id: 4, name: 'Limpieza',  emoji: '🧹' },
  { id: 5, name: 'Panadería', emoji: '🍞' },
  { id: 6, name: 'Conservas', emoji: '🥫' },
];

const n = Date.now();
const SEED_PRODUCTS = [
  { id: 1,  code: 'BEB-001', name: 'Coca Cola 500ml',       cat: 1, stock: 24, min: 10, price: 3.50, desc: '' },
  { id: 2,  code: 'BEB-002', name: 'Inca Kola 500ml',       cat: 1, stock: 18, min: 10, price: 3.50, desc: '' },
  { id: 3,  code: 'BEB-003', name: 'Agua San Luis 600ml',   cat: 1, stock: 6,  min: 12, price: 1.50, desc: 'Stock bajo' },
  { id: 4,  code: 'SNK-001', name: 'Doritos 45g',           cat: 2, stock: 3,  min: 8,  price: 2.50, desc: '' },
  { id: 5,  code: 'SNK-002', name: 'Pringles Original',     cat: 2, stock: 0,  min: 6,  price: 8.00, desc: '' },
  { id: 6,  code: 'LAC-001', name: 'Gloria Leche Entera 1L',cat: 3, stock: 15, min: 10, price: 5.80, desc: '' },
  { id: 7,  code: 'LAC-002', name: 'Yogurt Laive 200g',     cat: 3, stock: 7,  min: 8,  price: 2.20, desc: '' },
  { id: 8,  code: 'LIM-001', name: 'Lejía Clorox 1L',       cat: 4, stock: 11, min: 5,  price: 4.50, desc: '' },
  { id: 9,  code: 'PAN-001', name: 'Pan de Molde Bimbo',    cat: 5, stock: 4,  min: 5,  price: 7.50, desc: '' },
  { id: 10, code: 'CON-001', name: 'Atún Florida 170g',     cat: 6, stock: 22, min: 10, price: 4.20, desc: '' },
];

const SEED_HISTORY = [
  { id: 1, type: 'entrada', pid: 1, qty: 24, note: 'Stock inicial',    date: new Date(n - 172800000).toISOString() },
  { id: 2, type: 'entrada', pid: 2, qty: 18, note: 'Stock inicial',    date: new Date(n - 172800000).toISOString() },
  { id: 3, type: 'salida',  pid: 3, qty: 6,  note: 'Venta mostrador',  date: new Date(n - 86400000).toISOString()  },
  { id: 4, type: 'salida',  pid: 5, qty: 2,  note: 'Venta',            date: new Date(n - 3600000).toISOString()   },
];

// ─── GLOBAL STATE STORE ───────────────────────────────────────────
let _state = {
  products:   [...SEED_PRODUCTS],
  categories: [...SEED_CATEGORIES],
  history:    [...SEED_HISTORY],
};

export function getState() { return { ..._state }; }

export function setState(updater) {
  _state = typeof updater === 'function' ? updater(_state) : { ..._state, ...updater };
  bus.emit('state:change', _state);
}

export function useStore(selector) {
  const [val, setVal] = useState(() => selector(_state));
  useEffect(() => {
    setVal(selector(_state));
    const unsub = bus.on('state:change', newState => setVal(selector(newState)));
    return unsub;
  }, []);
  return val;
}
