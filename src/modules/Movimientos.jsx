// ─── MODULE: MOVIMIENTOS ──────────────────────────────────────────
import { useState } from 'react';
import { tokens } from '../core/theme';
import { Button, Input, Select, addToast } from '../core/ui';
import { useProducts, getProductStatus } from '../services/products.service';
import { InventoryAPI } from '../services/inventory.service';

function MovType({ id, icon, label, desc, selected, onClick }) {
  return (
    <div
      onClick={onClick}
      style={{
        padding: 16,
        borderRadius: tokens.radius.lg,
        border: `2px solid ${selected ? (id === 'entrada' ? tokens.colors.success : tokens.colors.danger) : tokens.colors.border}`,
        background: selected ? (id === 'entrada' ? 'rgba(34,197,94,0.08)' : 'rgba(239,68,68,0.08)') : 'transparent',
        cursor: 'pointer',
        textAlign: 'center',
        transition: 'all 0.15s',
        userSelect: 'none',
      }}
    >
      <div style={{ fontSize: 24, marginBottom: 6 }}>{icon}</div>
      <div style={{ fontSize: 14, fontWeight: 700 }}>{label}</div>
      <div style={{ fontSize: 11, color: tokens.colors.muted, marginTop: 2, fontFamily: tokens.fonts.mono }}>{desc}</div>
    </div>
  );
}

export default function Movimientos() {
  const products = useProducts();
  const [movType, setMovType] = useState('entrada');
  const [pid, setPid]         = useState('');
  const [qty, setQty]         = useState(1);
  const [note, setNote]       = useState('');

  const selectedProd = products.find(p => p.id === parseInt(pid));
  const st = selectedProd ? getProductStatus(selectedProd) : null;
  const stColor = st === 'ok' ? tokens.colors.success : st === 'low' ? tokens.colors.warn : tokens.colors.danger;

  const handleRegister = () => {
    if (!pid) { addToast('⚠ Selecciona un producto', 'error'); return; }
    const q = parseInt(qty);
    if (!q || q < 1) { addToast('⚠ Cantidad inválida', 'error'); return; }
    try {
      InventoryAPI.applyMovement({ type: movType, pid: parseInt(pid), qty: q, note: note || undefined });
      addToast(`✓ ${movType === 'entrada' ? 'Entrada' : 'Salida'} de ${q} uds registrada`, 'success');
      setPid(''); setQty(1); setNote('');
    } catch (err) {
      addToast(`⚠ ${err.message}`, 'error');
    }
  };

  const prodOptions = [
    { value: '', label: '— Seleccionar producto —' },
    ...products.map(p => ({ value: p.id, label: `${p.code} — ${p.name} (${p.stock} uds)` })),
  ];

  return (
    <div style={{ maxWidth: 560 }}>
      <p style={{ color: tokens.colors.muted, fontSize: 13, marginBottom: 20, fontFamily: tokens.fonts.mono }}>
        Registra entradas o salidas de stock de tus productos.
      </p>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 20 }}>
        <MovType id="entrada" icon="📥" label="Entrada" desc="Compra / Recepción" selected={movType === 'entrada'} onClick={() => setMovType('entrada')} />
        <MovType id="salida"  icon="📤" label="Salida"  desc="Venta / Consumo"   selected={movType === 'salida'}  onClick={() => setMovType('salida')} />
      </div>

      <div style={{
        background: tokens.colors.card,
        border: `1px solid ${tokens.colors.border}`,
        borderRadius: tokens.radius.lg,
        padding: 22,
        display: 'flex', flexDirection: 'column', gap: 14,
      }}>
        <Select label="Producto" value={pid} onChange={setPid} options={prodOptions} />

        {selectedProd && (
          <div style={{
            background: tokens.colors.surface,
            border: `1px solid ${tokens.colors.border}`,
            borderRadius: tokens.radius.md,
            padding: '10px 14px',
            fontFamily: tokens.fonts.mono,
            fontSize: 12,
            color: tokens.colors.muted,
          }}>
            <strong style={{ color: tokens.colors.text }}>{selectedProd.name}</strong>
            {' '}·{' '}
            Stock: <strong style={{ color: stColor }}>{selectedProd.stock} uds</strong>
            {' '}·{' '}
            Mín: {selectedProd.min}
          </div>
        )}

        <Input label="Cantidad" type="number" value={qty} onChange={setQty} min="1" />
        <Input label="Motivo / Nota" value={note} onChange={setNote} placeholder="ej. Compra proveedor, Venta mostrador..." />

        <Button variant="primary" onClick={handleRegister} style={{ justifyContent: 'center', padding: 12 }}>
          {movType === 'entrada' ? '📥 Registrar Entrada' : '📤 Registrar Salida'}
        </Button>
      </div>
    </div>
  );
}
