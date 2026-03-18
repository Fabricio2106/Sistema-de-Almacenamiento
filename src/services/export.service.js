// ─── EXPORT MICROSERVICE ──────────────────────────────────────────
// Handles data export in different formats.

export const ExportAPI = {
  toCSV(products, categories) {
    const headers = ['Código', 'Nombre', 'Categoría', 'Stock', 'Mínimo', 'Precio (S/)', 'Estado'];
    const statusLabel = s => s === 'ok' ? 'Normal' : s === 'low' ? 'Bajo' : 'Agotado';
    const getStatus = p => p.stock === 0 ? 'out' : p.stock <= p.min ? 'low' : 'ok';

    const rows = products.map(p => {
      const cat = categories.find(c => c.id === p.cat);
      return [
        p.code,
        `"${p.name}"`,
        cat ? cat.name : '—',
        p.stock,
        p.min,
        p.price.toFixed(2),
        statusLabel(getStatus(p)),
      ];
    });

    const csv = '\uFEFF' + [headers, ...rows].map(r => r.join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `inventario_ministock_${new Date().toISOString().slice(0,10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  },
};
