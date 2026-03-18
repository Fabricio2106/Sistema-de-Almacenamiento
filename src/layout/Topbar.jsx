// ─── TOPBAR LAYOUT COMPONENT ──────────────────────────────────────
import { tokens } from '../core/theme';
import { Button } from '../core/ui';

const VIEW_TITLES = {
  dashboard:   'Dashboard',
  inventario:  'Inventario',
  movimientos: 'Movimientos',
  historial:   'Historial',
  alertas:     'Alertas',
  categorias:  'Categorías',
};

export default function Topbar({ activeView, search, onSearch, onAddProduct }) {
  return (
    <div style={{
      background: tokens.colors.surface,
      borderBottom: `1px solid ${tokens.colors.border}`,
      padding: '16px 32px',
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      position: 'sticky', top: 0, zIndex: 10,
    }}>
      <div style={{ fontSize: 20, fontWeight: 800 }}>
        {VIEW_TITLES[activeView] || activeView}
      </div>
      <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
        <input
          type="text"
          value={search}
          onChange={e => onSearch(e.target.value)}
          placeholder="Buscar producto..."
          style={{
            background: tokens.colors.card,
            border: `1px solid ${tokens.colors.border}`,
            borderRadius: tokens.radius.md,
            padding: '8px 14px',
            fontFamily: tokens.fonts.mono,
            fontSize: 12,
            color: tokens.colors.text,
            width: 200,
            outline: 'none',
          }}
        />
        <Button variant="primary" onClick={onAddProduct}>+ Agregar Producto</Button>
      </div>
    </div>
  );
}
