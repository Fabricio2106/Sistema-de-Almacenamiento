// ─── APP.JSX — Root Component ─────────────────────────────────────
// Wires all microservices, modules and layout together.
// Navigation state lives here as the "shell".

import { useState } from 'react';
import { tokens, globalCSS } from './core/theme';
import { ToastContainer } from './core/ui';

// Layout
import Sidebar   from './layout/Sidebar';
import Topbar    from './layout/Topbar';

// Modules (views)
import Dashboard   from './modules/Dashboard';
import Inventario  from './modules/Inventario';
import Movimientos from './modules/Movimientos';
import Historial   from './modules/Historial';
import Alertas     from './modules/Alertas';
import Categorias  from './modules/Categorias';

// Shared modals
import ProductModal  from './modules/ProductModal';
import QuickMovModal from './modules/QuickMovModal';

// Boot services (side-effects: register bus listeners)
import './services/inventory.service';

export default function App() {
  const [activeView,  setActiveView]  = useState('dashboard');
  const [invFilter,   setInvFilter]   = useState('all');
  const [search,      setSearch]      = useState('');

  // Global modals managed at shell level
  const [addModal,  setAddModal]  = useState(false);
  const [qmov,      setQmov]      = useState({ open: false, pid: null, type: 'entrada' });

  // Navigation handler — allows modules to navigate with optional filter
  const handleNavigate = (view, filter) => {
    setActiveView(view);
    if (view === 'inventario' && filter) setInvFilter(filter);
  };

  // Quick movement handler — opened from Dashboard / Alertas
  const handleQuickMov = (pid, type) => {
    setQmov({ open: true, pid, type });
  };

  const renderView = () => {
    switch (activeView) {
      case 'dashboard':
        return <Dashboard onNavigate={handleNavigate} onQuickMov={handleQuickMov} />;
      case 'inventario':
        return <Inventario initialFilter={invFilter} search={search} />;
      case 'movimientos':
        return <Movimientos />;
      case 'historial':
        return <Historial />;
      case 'alertas':
        return <Alertas />;
      case 'categorias':
        return <Categorias />;
      default:
        return <Dashboard onNavigate={handleNavigate} onQuickMov={handleQuickMov} />;
    }
  };

  return (
    <>
      <style>{globalCSS}</style>

      <div style={{ display: 'grid', gridTemplateColumns: '220px 1fr', minHeight: '100vh' }}>
        {/* SIDEBAR */}
        <Sidebar active={activeView} onNavigate={handleNavigate} />

        {/* MAIN */}
        <div style={{ overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
          <Topbar
            activeView={activeView}
            search={search}
            onSearch={setSearch}
            onAddProduct={() => setAddModal(true)}
          />
          <div style={{
            flex: 1,
            overflowY: 'auto',
            padding: '28px 32px',
            background: tokens.colors.bg,
          }}>
            {renderView()}
          </div>
        </div>
      </div>

      {/* GLOBAL MODALS */}
      <ProductModal
        open={addModal}
        onClose={() => setAddModal(false)}
        editProduct={null}
      />
      <QuickMovModal
        open={qmov.open}
        onClose={() => setQmov({ open: false, pid: null, type: 'entrada' })}
        productId={qmov.pid}
        movType={qmov.type}
      />

      {/* TOAST NOTIFICATIONS */}
      <ToastContainer />
    </>
  );
}
