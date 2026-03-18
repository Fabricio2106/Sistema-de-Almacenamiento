// ─── MODULE: ALERTAS ──────────────────────────────────────────────
import { useState } from 'react';
import { tokens } from '../core/theme';
import { Button, Empty } from '../core/ui';
import { useProducts, useCategories, getProductStatus, getCategoryById } from '../services/products.service';
import QuickMovModal from './QuickMovModal';

export default function Alertas() {
  const products   = useProducts();
  const categories = useCategories();
  const alerts     = products.filter(p => getProductStatus(p) !== 'ok');
  const [qmov, setQmov] = useState({ open: false, pid: null, type: 'entrada' });

  const sortedAlerts = [...alerts].sort((a, b) => {
    const order = { out: 0, low: 1 };
    return (order[getProductStatus(a)] || 2) - (order[getProductStatus(b)] || 2);
  });

  return (
    <div>
      <p style={{ color: tokens.colors.muted, fontSize: 13, marginBottom: 20, fontFamily: tokens.fonts.mono }}>
        Productos que requieren atención inmediata.
      </p>

      {!sortedAlerts.length
        ? <Empty icon="✅" message="¡Todo el stock está en niveles normales!" />
        : sortedAlerts.map(p => {
            const st  = getProductStatus(p);
            const cat = getCategoryById(categories, p.cat);
            const isDanger = st === 'out';
            return (
              <div key={p.id} style={{
                background: tokens.colors.card,
                border: `1px solid ${tokens.colors.border}`,
                borderLeft: `3px solid ${isDanger ? tokens.colors.danger : tokens.colors.warn}`,
                borderRadius: tokens.radius.md,
                padding: '14px 16px',
                display: 'flex',
                alignItems: 'center',
                gap: 14,
                marginBottom: 8,
              }}>
                <div style={{ fontSize: 24, flexShrink: 0 }}>{isDanger ? '🚨' : '⚠️'}</div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 14, fontWeight: 700 }}>{cat.emoji} {p.name}</div>
                  <div style={{ fontSize: 12, color: tokens.colors.muted, fontFamily: tokens.fonts.mono, marginTop: 2 }}>
                    {isDanger ? 'SIN STOCK — reposición urgente' : `Stock actual: ${p.stock} uds (mínimo: ${p.min})`}
                  </div>
                </div>
                <div style={{
                  fontFamily: tokens.fonts.mono, fontSize: 14, fontWeight: 700,
                  color: isDanger ? tokens.colors.danger : tokens.colors.warn,
                  marginRight: 8,
                }}>
                  {p.stock} uds
                </div>
                <Button variant="primary" size="sm" onClick={() => setQmov({ open: true, pid: p.id, type: 'entrada' })}>
                  + Reponer
                </Button>
              </div>
            );
          })
      }

      <QuickMovModal
        open={qmov.open}
        onClose={() => setQmov({ open: false, pid: null, type: 'entrada' })}
        productId={qmov.pid}
        movType={qmov.type}
      />
    </div>
  );
}
