// ─── PRODUCT FORM MODAL ───────────────────────────────────────────
import { useState, useEffect } from 'react';
import { Modal, Input, Select, Button, addToast } from '../core/ui';
import { ProductsAPI, CategoriesAPI, useCategories } from '../services/products.service';

const EMPTY_FORM = { code: '', name: '', cat: '', stock: 0, min: 5, price: 0, desc: '' };

export default function ProductModal({ open, onClose, editProduct }) {
  const categories = useCategories();
  const [form, setForm] = useState(EMPTY_FORM);

  useEffect(() => {
    if (open) {
      if (editProduct) {
        setForm({ ...editProduct });
      } else {
        const nextCode = `PRD-${String(ProductsAPI.getAll().length + 1).padStart(3, '0')}`;
        setForm({ ...EMPTY_FORM, code: nextCode, cat: categories[0]?.id || '' });
      }
    }
  }, [open, editProduct]);

  const set = (key, val) => setForm(f => ({ ...f, [key]: val }));

  const handleSave = () => {
    if (!form.name.trim()) { addToast('⚠ Ingresa el nombre del producto', 'error'); return; }
    if (!form.code.trim()) { addToast('⚠ Ingresa un código', 'error'); return; }
    const existing = ProductsAPI.getAll().find(p => p.code === form.code && p.id !== editProduct?.id);
    if (existing) { addToast('⚠ Código ya en uso', 'error'); return; }

    const data = {
      code:  form.code.trim(),
      name:  form.name.trim(),
      cat:   parseInt(form.cat),
      stock: parseInt(form.stock) || 0,
      min:   parseInt(form.min) || 0,
      price: parseFloat(form.price) || 0,
      desc:  form.desc.trim(),
    };

    if (editProduct) {
      ProductsAPI.update(editProduct.id, data);
      addToast('✓ Producto actualizado', 'success');
    } else {
      ProductsAPI.create(data);
      addToast('✓ Producto agregado', 'success');
    }
    onClose();
  };

  const catOptions = [
    { value: '', label: '— Seleccionar —' },
    ...categories.map(c => ({ value: c.id, label: `${c.emoji} ${c.name}` })),
  ];

  return (
    <Modal open={open} onClose={onClose} title={editProduct ? <><span style={{ color: '#f5c518' }}>Editar</span> Producto</> : <>Nuevo <span style={{ color: '#f5c518' }}>Producto</span></>}>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
        <Input label="Código"        value={form.code}  onChange={v => set('code', v)}  placeholder="PRD-001" />
        <Input label="Nombre"        value={form.name}  onChange={v => set('name', v)}  placeholder="ej. Coca Cola 500ml" />
        <Select label="Categoría"    value={form.cat}   onChange={v => set('cat', v)}   options={catOptions} />
        <Input label="Precio (S/.)"  value={form.price} onChange={v => set('price', v)} type="number" min="0" step="0.10" />
        <Input label="Stock Actual"  value={form.stock} onChange={v => set('stock', v)} type="number" min="0" />
        <Input label="Stock Mínimo"  value={form.min}   onChange={v => set('min', v)}   type="number" min="0" />
        <div style={{ gridColumn: '1/-1' }}>
          <Input label="Descripción (opcional)" value={form.desc} onChange={v => set('desc', v)} placeholder="Notas adicionales..." />
        </div>
      </div>
      <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10, marginTop: 22 }}>
        <Button variant="ghost" onClick={onClose}>Cancelar</Button>
        <Button variant="primary" onClick={handleSave}>💾 Guardar Producto</Button>
      </div>
    </Modal>
  );
}
