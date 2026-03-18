// ─── SIDEBAR LAYOUT COMPONENT ─────────────────────────────────────
import { useState } from 'react';
import { tokens } from '../core/theme';
import { useAlertCount } from '../services/alerts.service';

const NAV_ITEMS = [
  { section: 'Principal' },
  { id: 'dashboard',   icon: '⬡', label: 'Dashboard' },
  { id: 'inventario',  icon: '◫', label: 'Inventario' },
  { section: 'Operaciones' },
  { id: 'movimientos', icon: '⇅', label: 'Movimientos' },
  { id: 'historial',   icon: '◷', label: 'Historial' },
  { section: 'Alertas' },
  { id: 'alertas',     icon: '⚠', label: 'Alertas', badge: true },
  { section: 'Config' },
  { id: 'categorias',  icon: '◈', label: 'Categorías' },
];

function NavItem({ item, active, onClick, alertCount }) {
  const [hov, setHov] = useState(false);
  const isActive = active === item.id;
  return (
    <div
      onClick={() => onClick(item.id)}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        display: 'flex', alignItems: 'center', gap: 10,
        padding: '10px 12px',
        borderRadius: tokens.radius.md,
        cursor: 'pointer',
        fontSize: 14, fontWeight: 600,
        color: isActive ? tokens.colors.accent : hov ? tokens.colors.text : tokens.colors.muted,
        background: isActive ? 'rgba(245,197,24,0.1)' : hov ? tokens.colors.card : 'transparent',
        border: `1px solid ${isActive ? 'rgba(245,197,24,0.2)' : 'transparent'}`,
        transition: 'all 0.15s',
        marginBottom: 2,
        userSelect: 'none',
      }}
    >
      <span style={{ fontSize: 16, width: 20, textAlign: 'center' }}>{item.icon}</span>
      {item.label}
      {item.badge && alertCount > 0 && (
        <span style={{
          marginLeft: 'auto',
          background: tokens.colors.danger,
          color: '#fff',
          fontFamily: tokens.fonts.mono,
          fontSize: 9, fontWeight: 700,
          padding: '2px 6px',
          borderRadius: 10,
        }}>
          {alertCount}
        </span>
      )}
    </div>
  );
}

export default function Sidebar({ active, onNavigate }) {
  const alertCount = useAlertCount();

  return (
    <aside style={{
      background: tokens.colors.surface,
      borderRight: `1px solid ${tokens.colors.border}`,
      display: 'flex', flexDirection: 'column',
      position: 'sticky', top: 0, height: '100vh',
      overflowY: 'auto',
      width: 220, flexShrink: 0,
    }}>
      {/* LOGO */}
      <div style={{ padding: '24px 20px 20px', borderBottom: `1px solid ${tokens.colors.border}` }}>
        <div style={{ fontFamily: tokens.fonts.mono, fontSize: 10, color: tokens.colors.accent, letterSpacing: 3, textTransform: 'uppercase', marginBottom: 4 }}>
          ▸ v2.0
        </div>
        <div style={{ fontFamily: tokens.fonts.display, fontSize: 22, fontWeight: 700, letterSpacing: -0.5 }}>
          Maxi<span style={{ color: tokens.colors.accent }}>Ahorro</span>
        </div>
      </div>

      {/* NAV */}
      <nav style={{ flex: 1, padding: '16px 12px' }}>
        {NAV_ITEMS.map((item, i) => {
          if (item.section) {
            return (
              <div key={i} style={{
                fontFamily: tokens.fonts.mono, fontSize: 9, letterSpacing: 2,
                color: tokens.colors.muted, textTransform: 'uppercase',
                padding: '12px 8px 6px',
              }}>
                {item.section}
              </div>
            );
          }
          return (
            <NavItem key={item.id} item={item} active={active} onClick={onNavigate} alertCount={alertCount} />
          );
        })}
      </nav>

      {/* FOOTER */}
      <div style={{ padding: 16, borderTop: `1px solid ${tokens.colors.border}`, fontFamily: tokens.fonts.mono, fontSize: 10, color: tokens.colors.muted }}>
        <div>MiniStock © 2025</div>
        <div style={{ marginTop: 4, color: tokens.colors.accent }}>■ Sistema activo</div>
      </div>
    </aside>
  );
}
