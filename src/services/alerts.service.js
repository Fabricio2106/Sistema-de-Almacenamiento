// ─── ALERTS MICROSERVICE ─────────────────────────────────────────
// Reactive alert system. Subscribes to stock changes
// and computes alert state independently.

import { useStore, bus } from '../core/store';
import { getProductStatus } from './products.service';

export const AlertsAPI = {
  getAll(products) {
    return products.filter(p => getProductStatus(p) !== 'ok');
  },
  getCritical(products) {
    return products.filter(p => getProductStatus(p) === 'out');
  },
  getWarning(products) {
    return products.filter(p => getProductStatus(p) === 'low');
  },
  getCount(products) {
    return products.filter(p => getProductStatus(p) !== 'ok').length;
  },
};

export function useAlertCount() {
  return useStore(s => s.products.filter(p => getProductStatus(p) !== 'ok').length);
}

export function useAlertProducts() {
  return useStore(s => s.products.filter(p => getProductStatus(p) !== 'ok'));
}
