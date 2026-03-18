# MiniStock v2.0 — Sistema de Stock para Minimarket

Sistema de gestión de almacén construido con **React 18** y arquitectura de **microservicios frontend**.

---

## Instalación y arranque

```bash
npm install
npm run dev
# → http://localhost:3000
```

---

## Arquitectura Microservicio (Frontend)

Cada capa tiene una responsabilidad única y se comunica con el resto a través de un **Event Bus** centralizado, sin acoplamiento directo entre módulos.

```
ministock/
├── src/
│   ├── core/                    ← Núcleo compartido
│   │   ├── theme.js             ← Design tokens & CSS global
│   │   ├── store.js             ← Estado global + Event Bus
│   │   └── ui.jsx               ← Librería de componentes UI
│   │
│   ├── services/                ← MICROSERVICIOS
│   │   ├── products.service.js  ← CRUD productos y categorías
│   │   ├── inventory.service.js ← Movimientos de stock
│   │   ├── alerts.service.js    ← Sistema de alertas reactivo
│   │   └── export.service.js    ← Exportación de datos
│   │
│   ├── modules/                 ← VISTAS (React Components)
│   │   ├── Dashboard.jsx        ← Panel principal con KPIs
│   │   ├── Inventario.jsx       ← Tabla de productos con filtros
│   │   ├── Movimientos.jsx      ← Formulario de entrada/salida
│   │   ├── Historial.jsx        ← Log de movimientos
│   │   ├── Alertas.jsx          ← Productos con stock bajo/agotado
│   │   ├── Categorias.jsx       ← CRUD categorías
│   │   ├── ProductModal.jsx     ← Modal agregar/editar producto
│   │   ├── QuickMovModal.jsx    ← Modal movimiento rápido
│   │   └── ConfirmModal.jsx     ← Modal confirmación eliminar
│   │
│   ├── layout/                  ← LAYOUT COMPONENTS
│   │   ├── Sidebar.jsx          ← Navegación lateral
│   │   └── Topbar.jsx           ← Barra superior + búsqueda
│   │
│   ├── App.jsx                  ← Shell: router + estado de navegación
│   └── main.jsx                 ← Entry point
│
├── index.html
├── vite.config.js
└── package.json
```

---

## Comunicación entre Microservicios

Los servicios **nunca se llaman directamente**. Se comunican mediante el **EventBus**:

```
ProductsAPI.create(data)
    │
    └──► bus.emit('inventory:movement', { type:'entrada', pid, qty })
              │
              └──► InventoryAPI.record(...)   ← escucha automáticamente
```

### Eventos del Bus

| Evento                  | Emisor             | Receptor           |
|-------------------------|--------------------|--------------------|
| `inventory:movement`    | products.service   | inventory.service  |
| `products:created`      | products.service   | (listeners libres) |
| `products:updated`      | products.service   | (listeners libres) |
| `products:deleted`      | products.service   | (listeners libres) |
| `history:recorded`      | inventory.service  | (listeners libres) |
| `categories:created`    | products.service   | (listeners libres) |
| `state:change`          | store              | useStore() hooks   |

---

## Módulos y Funcionalidades

| Módulo       | Funcionalidades                                                         |
|--------------|-------------------------------------------------------------------------|
| Dashboard    | KPIs, progreso por categoría, alertas activas, actividad reciente       |
| Inventario   | Tabla filtrable, búsqueda, exportar CSV, editar, +/- stock, eliminar   |
| Movimientos  | Registrar entradas y salidas con motivo                                 |
| Historial    | Log completo filtrado por tipo                                          |
| Alertas      | Lista de stock bajo/agotado, reposición directa                        |
| Categorías   | CRUD de categorías con validación                                       |

---

## Stack Tecnológico

- **React 18** — UI reactiva con hooks
- **Vite 5** — bundler ultrarrápido
- **Custom Store** — estado global con EventBus propio (sin Redux/Zustand)
- **CSS-in-JS inline** — estilos sin dependencias externas
- **Google Fonts** — Syne + Space Mono

---

## Extender el sistema

Para agregar un nuevo microservicio:

1. Crear `src/services/nuevo.service.js`
2. Exponer su API y hooks
3. Escuchar eventos del bus si necesita reaccionar a otros servicios
4. Crear el módulo en `src/modules/NuevoModulo.jsx`
5. Registrarlo en `App.jsx`
