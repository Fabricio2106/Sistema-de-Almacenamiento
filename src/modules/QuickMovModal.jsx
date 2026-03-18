// ─── QUICK MOVEMENT MODAL ─────────────────────────────────────────
import { useState, useEffect } from 'react';
import { Modal, Input, Button, addToast } from '../core/ui';
import { ProductsAPI, getProductStatus } from '../services/products.service';
import { InventoryAPI } from '../services/inventory.service';
import { tokens } from '../core/theme';

export default function QuickMovModal({ open, onClose, productId, movType }) {
  const [qty, setQty] = useState(1);
  const [note, setNote] = useState('');
  const product = productId ? ProductsAPI.getById(productId) : null;

  useEffect(() => {
    if (open) { setQty(1); setNote(''); }
  }, [open, productId]);

  const isIn = movType === 'entrada';
  const st = product ? getProductStatus(product) : 'ok';
  const stColor = st === 'ok' ? tokens.colors.success : st === 'low' ? tokens.colors.warn : tokens.colors.danger;

  const handleConfirm = () => {
    const q = parseInt(qty);
    if (!q || q < 1) { addToast('⚠ Cantidad inválida', 'error'); return; }
    try {
      InventoryAPI.applyMovement({ type: movType, pid: productId, qty: q, note: note || (isIn ? 'Entrada rápida' : 'Salida rápida') });
      addToast(`✓ ${q} uds ${isIn ? 'agregadas a' : 'retiradas de'} ${product?.name}`, 'success');
      onClose();
    } catch (err) {
      addToast(`⚠ ${err.message}`, 'error');
    }
  };

  return (
    <Modal
      open={open}
      onClose={onClose}
      width={400}
      title={isIn ? <><span style={{ color: tokens.colors.accent }}>Agregar</span> Stock</> : <><span style={{ color: tokens.colors.danger }}>Retirar</span> Stock</>}
    >
      {product && (
        <div style={{
          background: tokens.colors.surface,
          border: `1px solid ${tokens.colors.border}`,
          borderRadius: tokens.radius.md,
          padding: '14px 16px',
          marginBottom: 18,
          display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        }}>
          <div>
            <div style={{ fontSize: 14, fontWeight: 700 }}>{product.name}</div>
            <div style={{ fontFamily: tokens.fonts.mono, fontSize: 11, color: tokens.colors.muted, marginTop: 4 }}>{product.code}</div>
          </div>
          <div style={{ fontFamily: tokens.fonts.mono, fontSize: 13, color: stColor }}>
            Stock: <strong>{product.stock}</strong> uds
          </div>
        </div>
      )}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
        <Input label="Cantidad" type="number" value={qty} onChange={setQty} min="1" />
        <Input label="Nota (opcional)" value={note} onChange={setNote} placeholder="Motivo del movimiento..." />
      </div>
      <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10, marginTop: 22 }}>
        <Button variant="ghost" onClick={onClose}>Cancelar</Button>
        <Button variant={isIn ? 'success' : 'danger'} onClick={handleConfirm}>
          {isIn ? '📥 Confirmar Entrada' : '📤 Confirmar Salida'}
        </Button>
      </div>
    </Modal>
  );
}
