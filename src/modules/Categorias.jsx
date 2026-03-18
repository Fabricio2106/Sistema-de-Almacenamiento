// ─── MODULE: CATEGORÍAS ───────────────────────────────────────────
import { useState } from 'react';
import { tokens } from '../core/theme';
import { Card, Button, IconButton, Modal, Input, TableWrap, Table, TR, TD, Badge, addToast } from '../core/ui';
import { useProducts, useCategories, CategoriesAPI } from '../services/products.service';
import ConfirmModal from './ConfirmModal';

function CatModal({ open, onClose }) {
  const [emoji, setEmoji] = useState('');
  const [name,  setName]  = useState('');
  const categories = useCategories();

  const handleSave = () => {
    if (!name.trim()) { addToast('⚠ Ingresa el nombre', 'error'); return; }
    if (categories.some(c => c.name.toLowerCase() === name.toLowerCase())) { addToast('⚠ Categoría ya existe', 'error'); return; }
    CategoriesAPI.create({ name: name.trim(), emoji: emoji.trim() || '📦' });
    addToast('✓ Categoría creada', 'success');
    setEmoji(''); setName('');
    onClose();
  };

  return (
    <Modal open={open} onClose={onClose} width={360} title={<>Nueva <span style={{ color: tokens.colors.accent }}>Categoría</span></>}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
        <Input label="Emoji / Ícono" value={emoji} onChange={setEmoji} placeholder="🥤" />
        <Input label="Nombre de Categoría" value={name} onChange={setName} placeholder="ej. Bebidas" />
      </div>
      <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10, marginTop: 22 }}>
        <Button variant="ghost" onClick={onClose}>Cancelar</Button>
        <Button variant="primary" onClick={handleSave}>Crear Categoría</Button>
      </div>
    </Modal>
  );
}

export default function Categorias() {
  const products   = useProducts();
  const categories = useCategories();
  const [catModal,  setCatModal]  = useState(false);
  const [delModal,  setDelModal]  = useState({ open: false, id: null, name: '' });

  return (
    <div>
      {/* GRID CARDS */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 14, marginBottom: 24 }}>
        {categories.map(c => {
          const count = products.filter(p => p.cat === c.id).length;
          return (
            <Card key={c.id} style={{ padding: 18, textAlign: 'center' }}>
              <div style={{ fontSize: 28, marginBottom: 8 }}>{c.emoji}</div>
              <div style={{ fontSize: 13, fontWeight: 700 }}>{c.name}</div>
              <div style={{ fontFamily: tokens.fonts.mono, fontSize: 11, color: tokens.colors.muted, marginTop: 4 }}>
                {count} producto{count !== 1 ? 's' : ''}
              </div>
            </Card>
          );
        })}
      </div>

      {/* TABLE */}
      <TableWrap
        title="Gestión de Categorías"
        action={<Button variant="primary" onClick={() => setCatModal(true)}>+ Nueva Categoría</Button>}
      >
        <Table columns={['Icono', 'Nombre', 'Productos', 'Acciones']}>
          {categories.map(c => {
            const count = products.filter(p => p.cat === c.id).length;
            return (
              <TR key={c.id}>
                <TD style={{ fontSize: 22 }}>{c.emoji}</TD>
                <TD><strong>{c.name}</strong></TD>
                <TD><Badge variant="ok">{count} producto{count !== 1 ? 's' : ''}</Badge></TD>
                <TD>
                  <IconButton icon="✕" variant="del" title="Eliminar categoría"
                    onClick={() => setDelModal({ open: true, id: c.id, name: c.name })} />
                </TD>
              </TR>
            );
          })}
        </Table>
      </TableWrap>

      <CatModal open={catModal} onClose={() => setCatModal(false)} />
      <ConfirmModal
        open={delModal.open}
        onClose={() => setDelModal({ open: false, id: null, name: '' })}
        onConfirm={() => {
          try {
            CategoriesAPI.delete(delModal.id);
            addToast('Categoría eliminada', 'info');
          } catch (e) {
            addToast(`⚠ ${e.message}`, 'error');
          }
        }}
        icon="📁"
        title={<>¿Eliminar <span style={{ color: '#ef4444' }}>categoría</span>?</>}
        subtitle="Esta acción no se puede deshacer."
        name={delModal.name}
      />
    </div>
  );
}
