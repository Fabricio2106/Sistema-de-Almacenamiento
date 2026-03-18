// ─── MODULE: HISTORIAL ────────────────────────────────────────────
import { useState } from 'react';
import { tokens } from '../core/theme';
import { FilterTabs, Empty } from '../core/ui';
import { useProducts } from '../services/products.service';
import { useHistory } from '../services/inventory.service';

const HIST_TABS = [
  { value: 'all',     label: 'Todos' },
  { value: 'entrada', label: '📥 Entradas' },
  { value: 'salida',  label: '📤 Salidas' },
  { value: 'ajuste',  label: '✏ Ajustes' },
];

const ICONS  = { entrada: '📥', salida: '📤', ajuste: '✏️' };
const COLORS = { entrada: tokens.colors.success, salida: tokens.colors.danger, ajuste: tokens.colors.accent };
const SIGNS  = { entrada: '+', salida: '-', ajuste: '~' };
const DOT_BG = {
  entrada: 'rgba(34,197,94,0.15)',
  salida:  'rgba(239,68,68,0.15)',
  ajuste:  'rgba(245,197,24,0.15)',
};

function fmtDate(iso) {
  const d = new Date(iso);
  return d.toLocaleDateString('es-PE') + ' ' + d.toLocaleTimeString('es-PE', { hour: '2-digit', minute: '2-digit' });
}

export default function Historial() {
  const [filter, setFilter] = useState('all');
  const items    = useHistory(filter);
  const products = useProducts();

  return (
    <div>
      <FilterTabs tabs={HIST_TABS} active={filter} onChange={setFilter} />
      {!items.length
        ? <Empty icon="📋" message="Sin movimientos registrados" />
        : items.map(h => {
            const prod = products.find(x => x.id === h.pid);
            const name = prod ? prod.name : 'Producto eliminado';
            return (
              <div key={h.id} style={{
                background: tokens.colors.card,
                border: `1px solid ${tokens.colors.border}`,
                borderRadius: tokens.radius.md,
                padding: '14px 18px',
                display: 'flex',
                alignItems: 'center',
                gap: 14,
                marginBottom: 8,
              }}>
                <div style={{
                  width: 36, height: 36,
                  borderRadius: tokens.radius.md,
                  background: DOT_BG[h.type] || tokens.colors.border,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: 16, flexShrink: 0,
                }}>
                  {ICONS[h.type] || '•'}
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 13, fontWeight: 700 }}>{name}</div>
                  <div style={{ fontFamily: tokens.fonts.mono, fontSize: 10, color: tokens.colors.muted, marginTop: 3 }}>
                    {h.note || '—'} · {fmtDate(h.date)}
                  </div>
                </div>
                <div style={{ fontFamily: tokens.fonts.mono, fontSize: 14, fontWeight: 700, color: COLORS[h.type] }}>
                  {SIGNS[h.type]}{h.qty} uds
                </div>
              </div>
            );
          })
      }
    </div>
  );
}
