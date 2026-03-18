// ─── CONFIRM DELETE MODAL ─────────────────────────────────────────
import { Modal, Button } from '../core/ui';
import { tokens } from '../core/theme';

export default function ConfirmModal({ open, onClose, onConfirm, icon = '🗑️', title, subtitle, name }) {
  return (
    <Modal open={open} onClose={onClose} width={360}>
      <div style={{ textAlign: 'center', padding: '8px 0' }}>
        <div style={{ fontSize: 44, marginBottom: 14 }}>{icon}</div>
        <div style={{ fontSize: 18, fontWeight: 800, marginBottom: 8 }}>
          {title || <>¿Eliminar <span style={{ color: tokens.colors.danger }}>elemento</span>?</>}
        </div>
        {subtitle && <div style={{ fontFamily: tokens.fonts.mono, fontSize: 12, color: tokens.colors.muted, marginBottom: 6 }}>{subtitle}</div>}
        {name && <div style={{ fontSize: 15, fontWeight: 700, marginBottom: 20, color: tokens.colors.text }}>{name}</div>}
        <div style={{ display: 'flex', justifyContent: 'center', gap: 12 }}>
          <Button variant="ghost" onClick={onClose}>Cancelar</Button>
          <Button variant="danger" onClick={() => { onConfirm(); onClose(); }}>Sí, eliminar</Button>
        </div>
      </div>
    </Modal>
  );
}
