// ─── MODULE: DASHBOARD ────────────────────────────────────────────
import { tokens } from '../core/theme';
import { Card, Badge, Button } from '../core/ui';
import { useProducts, useCategories, useProductStats, getProductStatus } from '../services/products.service';
import { useHistory } from '../services/inventory.service';
import { useAlertCount } from '../services/alerts.service';
import { InventoryAPI } from '../services/inventory.service';
import { addToast } from '../core/ui';

const ICONS = { entrada: '📥', salida: '📤', ajuste: '✏️' };
const SIGNS = { entrada: '+', salida: '-', ajuste: '~' };
const COLORS = { entrada: tokens.colors.success, salida: tokens.colors.danger, ajuste: tokens.colors.accent };

function ProgressBar({ pct, color }) {
  return (
    <div style={{ height: 6, background: tokens.colors.border, borderRadius: 3, overflow: 'hidden' }}>
      <div style={{ height: '100%', width: `${pct}%`, background: color, borderRadius: 3, transition: 'width 0.5s ease' }} />
    </div>
  );
}

function StatCard({ label, value, color, accent, onClick }) {
  return (
    <Card onClick={onClick} accent={accent} style={{ padding: 20 }}>
      <div style={{ fontFamily: tokens.fonts.mono, fontSize: 10, letterSpacing: '2px', textTransform: 'uppercase', color: tokens.colors.muted, marginBottom: 10 }}>{label}</div>
      <div style={{ fontSize: 32, fontWeight: 800, letterSpacing: -1, color }}>{value}</div>
      <div style={{ fontFamily: tokens.fonts.mono, fontSize: 10, color: tokens.colors.muted, marginTop: 6 }}>ver →</div>
    </Card>
  );
}

export default function Dashboard({ onNavigate, onQuickMov }) {
  const products = useProducts();
  const categories = useCategories();
  const stats = useProductStats();
  const recent = useHistory('all').slice(0, 6);
  const alertProducts = products.filter(p => getProductStatus(p) !== 'ok');

  return (
    <div>
      {/* STAT CARDS */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 16, marginBottom: 28 }}>
        <StatCard label="Total Productos" value={stats.total} color={tokens.colors.accent}  accent={tokens.colors.accent}  onClick={() => onNavigate('inventario', 'all')} />
        <StatCard label="Stock Normal"    value={stats.ok}    color={tokens.colors.success} accent={tokens.colors.success} onClick={() => onNavigate('inventario', 'ok')} />
        <StatCard label="Stock Bajo"      value={stats.low}   color={tokens.colors.accent2} accent={tokens.colors.accent2} onClick={() => onNavigate('inventario', 'low')} />
        <StatCard label="Sin Stock"       value={stats.out}   color={tokens.colors.danger}  accent={tokens.colors.danger}  onClick={() => onNavigate('inventario', 'out')} />
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
        {/* CATEGORY PROGRESS */}
        <Card style={{ overflow: 'hidden' }}>
          <div style={{ padding: '14px 18px', borderBottom: `1px solid ${tokens.colors.border}`, fontSize: 13, fontWeight: 700 }}>📦 Stock por Categoría</div>
          <div style={{ padding: '14px 18px' }}>
            {categories.map(cat => {
              const prods = products.filter(p => p.cat === cat.id);
              if (!prods.length) return null;
              const tot = prods.reduce((s, p) => s + p.stock, 0);
              const mx = Math.max(tot + 10, 20);
              const pct = Math.min((tot / mx) * 100, 100);
              const issue = prods.some(p => getProductStatus(p) !== 'ok');
              return (
                <div key={cat.id} style={{ marginBottom: 12 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, marginBottom: 5 }}>
                    <span>{cat.emoji} {cat.name} <span style={{ color: tokens.colors.muted, fontFamily: tokens.fonts.mono, fontSize: 10 }}>({prods.length})</span></span>
                    <span style={{ fontFamily: tokens.fonts.mono, fontSize: 11 }}>{tot} uds</span>
                  </div>
                  <ProgressBar pct={pct} color={issue ? tokens.colors.warn : tokens.colors.success} />
                </div>
              );
            })}
          </div>
        </Card>

        {/* ALERTS PANEL */}
        <Card style={{ overflow: 'hidden' }}>
          <div style={{ padding: '14px 18px', borderBottom: `1px solid ${tokens.colors.border}`, display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: 13, fontWeight: 700 }}>
            <span>🔔 Alertas Activas</span>
            <Badge variant={alertProducts.length ? 'out' : 'ok'}>{alertProducts.length}</Badge>
          </div>
          <div style={{ padding: '14px 18px' }}>
            {!alertProducts.length
              ? <div style={{ textAlign: 'center', padding: '20px', color: tokens.colors.muted, fontSize: 13 }}>✅ Sin alertas activas</div>
              : alertProducts.slice(0, 5).map(p => {
                  const st = getProductStatus(p);
                  return (
                    <div key={p.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '9px 0', borderBottom: `1px solid ${tokens.colors.border}` }}>
                      <span style={{ fontSize: 13, fontWeight: 600 }}>{p.name}</span>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                        <span style={{ fontFamily: tokens.fonts.mono, fontSize: 12, color: st === 'out' ? tokens.colors.danger : tokens.colors.warn }}>
                          {st === 'out' ? 'AGOTADO' : `${p.stock} uds`}
                        </span>
                        <Button variant="warn" size="sm" onClick={() => onQuickMov(p.id, 'entrada')}>+ Reponer</Button>
                      </div>
                    </div>
                  );
                })
            }
          </div>
        </Card>

        {/* RECENT HISTORY */}
        <Card style={{ gridColumn: '1/-1', overflow: 'hidden' }}>
          <div style={{ padding: '14px 18px', borderBottom: `1px solid ${tokens.colors.border}`, display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: 13, fontWeight: 700 }}>
            <span>📋 Actividad Reciente</span>
            <Button variant="ghost" size="sm" onClick={() => onNavigate('historial')}>Ver todo →</Button>
          </div>
          <div style={{ padding: '0 18px' }}>
            {!recent.length
              ? <div style={{ textAlign: 'center', padding: 20, color: tokens.colors.muted, fontSize: 13 }}>Sin movimientos aún</div>
              : recent.map(h => {
                  const prod = products.find(x => x.id === h.pid);
                  const name = prod ? prod.name : 'Producto eliminado';
                  return (
                    <div key={h.id} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '10px 0', borderBottom: `1px solid ${tokens.colors.border}` }}>
                      <span style={{ fontSize: 18 }}>{ICONS[h.type] || '•'}</span>
                      <div style={{ flex: 1 }}>
                        <div style={{ fontSize: 13, fontWeight: 600 }}>{name}</div>
                        <div style={{ fontSize: 11, color: tokens.colors.muted, fontFamily: tokens.fonts.mono, marginTop: 2 }}>
                          {h.note} · {new Date(h.date).toLocaleDateString('es-PE')} {new Date(h.date).toLocaleTimeString('es-PE', { hour: '2-digit', minute: '2-digit' })}
                        </div>
                      </div>
                      <span style={{ fontFamily: tokens.fonts.mono, fontSize: 13, fontWeight: 700, color: COLORS[h.type] }}>
                        {SIGNS[h.type]}{h.qty}
                      </span>
                    </div>
                  );
                })
            }
          </div>
        </Card>
      </div>
    </div>
  );
}
