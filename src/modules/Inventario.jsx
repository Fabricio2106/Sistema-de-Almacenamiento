// ─── MODULE: INVENTARIO ───────────────────────────────────────────
import { useState } from 'react';
import { tokens } from '../core/theme';
import { Badge, Button, IconButton, FilterTabs, TableWrap, Table, TR, TD, Empty } from '../core/ui';
import { useProducts, useCategories, getProductStatus, statusLabel, getCategoryById, ProductsAPI } from '../services/products.service';
import { ExportAPI } from '../services/export.service';
import { addToast } from '../core/ui';
import ProductModal from './ProductModal';
import QuickMovModal from './QuickMovModal';
import ConfirmModal from './ConfirmModal';

const STATUS_TABS = [
  { value: 'all', label: 'Todos' },
  { value: 'ok',  label: '✓ Normal' },
  { value: 'low', label: '⚠ Bajo' },
  { value: 'out', label: '✕ Agotado' },
];

export default function Inventario({ initialFilter = 'all', search = '' }) {
  const products   = useProducts();
  const categories = useCategories();
  const [filter, setFilter] = useState(initialFilter);

  // Modals
  const [editModal,   setEditModal]   = useState({ open: false, product: null });
  const [qmovModal,   setQmovModal]   = useState({ open: false, pid: null, type: 'entrada' });
  const [delModal,    setDelModal]    = useState({ open: false, id: null, name: '' });

  const filtered = products.filter(p => {
    const matchSearch = p.name.toLowerCase().includes(search.toLowerCase()) || p.code.toLowerCase().includes(search.toLowerCase());
    const matchFilter = filter === 'all' || getProductStatus(p) === filter;
    return matchSearch && matchFilter;
  });

  const BADGE_MAP = { ok: 'ok', low: 'low', out: 'out' };

  return (
    <div>
      <FilterTabs tabs={STATUS_TABS} active={filter} onChange={setFilter} />
      <TableWrap
        title="Inventario General"
        action={<Button variant="ghost" onClick={() => { ExportAPI.toCSV(products, categories); addToast('✓ CSV exportado', 'success'); }}>↓ Exportar CSV</Button>}
      >
        <Table columns={['Código', 'Producto', 'Categoría', 'Stock', 'Mínimo', 'Precio', 'Estado', 'Acciones']}>
          {filtered.map(p => {
            const cat = getCategoryById(categories, p.cat);
            const st  = getProductStatus(p);
            return (
              <TR key={p.id}>
                <TD><span style={{ fontFamily: tokens.fonts.mono, fontSize: 11, color: tokens.colors.muted }}>{p.code}</span></TD>
                <TD>
                  <strong>{p.name}</strong>
                  {p.desc && <div style={{ fontSize: 11, color: tokens.colors.muted }}>{p.desc}</div>}
                </TD>
                <TD><Badge variant="cat">{cat.emoji} {cat.name}</Badge></TD>
                <TD><strong style={{ fontFamily: tokens.fonts.mono, fontSize: 14 }}>{p.stock}</strong></TD>
                <TD><span style={{ fontFamily: tokens.fonts.mono, color: tokens.colors.muted }}>{p.min}</span></TD>
                <TD><span style={{ fontFamily: tokens.fonts.mono }}>S/ {p.price.toFixed(2)}</span></TD>
                <TD><Badge variant={BADGE_MAP[st]}>{statusLabel(st)}</Badge></TD>
                <TD>
                  <div style={{ display: 'flex', gap: 6 }}>
                    <IconButton icon="✎" variant="edit" title="Editar"         onClick={() => setEditModal({ open: true, product: p })} />
                    <IconButton icon="+" variant="plus" title="Agregar stock"  onClick={() => setQmovModal({ open: true, pid: p.id, type: 'entrada' })} />
                    <IconButton icon="−" variant="minus" title="Retirar stock" onClick={() => setQmovModal({ open: true, pid: p.id, type: 'salida' })} />
                    <IconButton icon="✕" variant="del"  title="Eliminar"       onClick={() => setDelModal({ open: true, id: p.id, name: p.name })} />
                  </div>
                </TD>
              </TR>
            );
          })}
        </Table>
        {filtered.length === 0 && <Empty icon="📭" message="No hay productos que coincidan" />}
      </TableWrap>

      <ProductModal
        open={editModal.open}
        onClose={() => setEditModal({ open: false, product: null })}
        editProduct={editModal.product}
      />
      <QuickMovModal
        open={qmovModal.open}
        onClose={() => setQmovModal({ open: false, pid: null, type: 'entrada' })}
        productId={qmovModal.pid}
        movType={qmovModal.type}
      />
      <ConfirmModal
        open={delModal.open}
        onClose={() => setDelModal({ open: false, id: null, name: '' })}
        onConfirm={() => { ProductsAPI.delete(delModal.id); addToast('Producto eliminado', 'info'); }}
        icon="🗑️"
        title={<>¿Eliminar <span style={{ color: '#ef4444' }}>producto</span>?</>}
        subtitle="Esta acción no se puede deshacer."
        name={delModal.name}
      />
    </div>
  );
}
