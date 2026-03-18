import { useState, useEffect, useRef } from 'react';
import { tokens } from './theme';

// ─── BUTTON ──────────────────────────────────────────────────────
const BTN_VARIANTS = {
  primary: { bg: tokens.colors.accent,   color: '#000',              hover: '#e6b800' },
  danger:  { bg: tokens.colors.danger,   color: '#fff',              hover: '#dc2626' },
  success: { bg: tokens.colors.success,  color: '#000',              hover: '#16a34a' },
  warn:    { bg: tokens.colors.warn,     color: '#000',              hover: '#d97706' },
  ghost:   { bg: 'transparent',          color: tokens.colors.muted, hover: tokens.colors.card, border: `1px solid ${tokens.colors.border}` },
};

export function Button({ variant = 'primary', children, onClick, style, disabled, size = 'md' }) {
  const [hov, setHov] = useState(false);
  const v = BTN_VARIANTS[variant] || BTN_VARIANTS.primary;
  const sizes = { sm: '6px 12px', md: '9px 18px', lg: '12px 24px' };
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        padding: sizes[size],
        borderRadius: tokens.radius.md,
        border: v.border || 'none',
        background: hov ? v.hover : v.bg,
        color: v.color,
        fontSize: '13px',
        fontWeight: 700,
        fontFamily: tokens.fonts.display,
        cursor: disabled ? 'not-allowed' : 'pointer',
        opacity: disabled ? 0.5 : 1,
        display: 'inline-flex',
        alignItems: 'center',
        gap: '6px',
        transition: 'all 0.15s',
        transform: hov && !disabled ? 'translateY(-1px)' : 'none',
        whiteSpace: 'nowrap',
        ...style,
      }}
    >
      {children}
    </button>
  );
}

// ─── ICON BUTTON ─────────────────────────────────────────────────
const ICON_VARIANTS = {
  default: { hoverBg: tokens.colors.surface, hoverColor: tokens.colors.text },
  edit:    { hoverBg: 'rgba(245,197,24,0.1)', hoverColor: tokens.colors.accent,  hoverBorder: 'rgba(245,197,24,0.3)' },
  del:     { hoverBg: 'rgba(239,68,68,0.1)',  hoverColor: tokens.colors.danger,  hoverBorder: 'rgba(239,68,68,0.3)'  },
  plus:    { hoverBg: 'rgba(34,197,94,0.1)',  hoverColor: tokens.colors.success, hoverBorder: 'rgba(34,197,94,0.3)'  },
  minus:   { hoverBg: 'rgba(239,68,68,0.1)',  hoverColor: tokens.colors.danger,  hoverBorder: 'rgba(239,68,68,0.3)'  },
};

export function IconButton({ icon, variant = 'default', onClick, title }) {
  const [hov, setHov] = useState(false);
  const v = ICON_VARIANTS[variant];
  return (
    <button
      title={title}
      onClick={onClick}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        width: 30, height: 30,
        borderRadius: tokens.radius.sm,
        border: `1px solid ${hov && v.hoverBorder ? v.hoverBorder : tokens.colors.border}`,
        background: hov ? v.hoverBg : 'transparent',
        color: hov ? v.hoverColor : tokens.colors.muted,
        display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
        fontSize: '13px', cursor: 'pointer', transition: 'all 0.15s',
      }}
    >
      {icon}
    </button>
  );
}

// ─── BADGE ───────────────────────────────────────────────────────
const BADGE_STYLES = {
  ok:      { bg: 'rgba(34,197,94,0.15)',   color: tokens.colors.success },
  low:     { bg: 'rgba(245,158,11,0.15)',  color: tokens.colors.warn    },
  out:     { bg: 'rgba(239,68,68,0.15)',   color: tokens.colors.danger  },
  cat:     { bg: 'rgba(245,197,24,0.1)',   color: tokens.colors.accent, border: '1px solid rgba(245,197,24,0.2)' },
  neutral: { bg: tokens.colors.border,     color: tokens.colors.text    },
};

export function Badge({ variant = 'neutral', children }) {
  const s = BADGE_STYLES[variant] || BADGE_STYLES.neutral;
  return (
    <span style={{
      display: 'inline-block',
      padding: '3px 10px',
      borderRadius: '20px',
      fontFamily: tokens.fonts.mono,
      fontSize: '10px',
      fontWeight: 700,
      background: s.bg,
      color: s.color,
      border: s.border || 'none',
    }}>
      {children}
    </span>
  );
}

// ─── INPUT ───────────────────────────────────────────────────────
export function Input({ label, type = 'text', value, onChange, placeholder, min, step, style }) {
  const [focused, setFocused] = useState(false);
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', ...style }}>
      {label && (
        <label style={{ fontFamily: tokens.fonts.mono, fontSize: '10px', letterSpacing: '1.5px', textTransform: 'uppercase', color: tokens.colors.muted }}>
          {label}
        </label>
      )}
      <input
        type={type} value={value} onChange={e => onChange(e.target.value)}
        placeholder={placeholder} min={min} step={step}
        onFocus={() => setFocused(true)} onBlur={() => setFocused(false)}
        style={{
          background: tokens.colors.surface,
          border: `1px solid ${focused ? tokens.colors.accent : tokens.colors.border}`,
          borderRadius: tokens.radius.md,
          padding: '10px 12px',
          fontSize: '13px',
          color: tokens.colors.text,
          outline: 'none',
          width: '100%',
          transition: 'border-color 0.15s',
        }}
      />
    </div>
  );
}

// ─── SELECT ──────────────────────────────────────────────────────
export function Select({ label, value, onChange, options, style }) {
  const [focused, setFocused] = useState(false);
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', ...style }}>
      {label && (
        <label style={{ fontFamily: tokens.fonts.mono, fontSize: '10px', letterSpacing: '1.5px', textTransform: 'uppercase', color: tokens.colors.muted }}>
          {label}
        </label>
      )}
      <select
        value={value} onChange={e => onChange(e.target.value)}
        onFocus={() => setFocused(true)} onBlur={() => setFocused(false)}
        style={{
          background: tokens.colors.surface,
          border: `1px solid ${focused ? tokens.colors.accent : tokens.colors.border}`,
          borderRadius: tokens.radius.md,
          padding: '10px 12px',
          fontSize: '13px',
          color: tokens.colors.text,
          outline: 'none',
          width: '100%',
          transition: 'border-color 0.15s',
          cursor: 'pointer',
        }}
      >
        {options.map(opt => (
          <option key={opt.value} value={opt.value} style={{ background: tokens.colors.card }}>
            {opt.label}
          </option>
        ))}
      </select>
    </div>
  );
}

// ─── CARD ────────────────────────────────────────────────────────
export function Card({ children, style, onClick, accent }) {
  const [hov, setHov] = useState(false);
  return (
    <div
      onClick={onClick}
      onMouseEnter={() => onClick && setHov(true)}
      onMouseLeave={() => onClick && setHov(false)}
      style={{
        background: tokens.colors.card,
        border: `1px solid ${hov ? tokens.colors.accent : tokens.colors.border}`,
        borderRadius: tokens.radius.lg,
        position: 'relative',
        overflow: 'hidden',
        cursor: onClick ? 'pointer' : 'default',
        transform: hov ? 'translateY(-2px)' : 'none',
        transition: 'all 0.15s',
        ...(accent && { borderTop: `2px solid ${accent}` }),
        ...style,
      }}
    >
      {children}
    </div>
  );
}

// ─── MODAL ───────────────────────────────────────────────────────
export function Modal({ id, open, onClose, title, children, width = 500 }) {
  useEffect(() => {
    const handler = e => { if (e.key === 'Escape' && open) onClose(); };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [open, onClose]);

  if (!open) return null;
  return (
    <div
      onClick={e => { if (e.target === e.currentTarget) onClose(); }}
      style={{
        position: 'fixed', inset: 0,
        background: 'rgba(0,0,0,0.75)',
        backdropFilter: 'blur(4px)',
        zIndex: 200,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
      }}
    >
      <div style={{
        background: tokens.colors.card,
        border: `1px solid ${tokens.colors.border}`,
        borderRadius: tokens.radius.xl,
        padding: '28px',
        width, maxWidth: '95vw',
        maxHeight: '90vh',
        overflowY: 'auto',
        boxShadow: tokens.shadow.modal,
        animation: 'modalIn 0.2s ease',
      }}>
        {title && (
          <div style={{ fontSize: '18px', fontWeight: 800, marginBottom: '20px' }}>
            {title}
          </div>
        )}
        {children}
      </div>
      <style>{`@keyframes modalIn { from { opacity:0; transform:scale(0.95) translateY(10px); } to { opacity:1; transform:none; } }`}</style>
    </div>
  );
}

// ─── TOAST ───────────────────────────────────────────────────────
let _toastSetters = [];
export function addToast(msg, type = 'info') {
  _toastSetters.forEach(fn => fn(prev => [...prev, { id: Date.now() + Math.random(), msg, type }]));
}

export function ToastContainer() {
  const [toasts, setToasts] = useState([]);
  useEffect(() => { _toastSetters.push(setToasts); return () => { _toastSetters = _toastSetters.filter(f => f !== setToasts); }; }, []);
  useEffect(() => {
    if (toasts.length) {
      const t = setTimeout(() => setToasts(prev => prev.slice(1)), 3200);
      return () => clearTimeout(t);
    }
  }, [toasts]);

  const colors = { success: tokens.colors.success, error: tokens.colors.danger, info: tokens.colors.accent };
  return (
    <div style={{ position: 'fixed', bottom: 24, right: 24, zIndex: 999, display: 'flex', flexDirection: 'column', gap: 8 }}>
      {toasts.map(t => (
        <div key={t.id} style={{
          background: tokens.colors.card,
          border: `1px solid ${tokens.colors.border}`,
          borderLeft: `3px solid ${colors[t.type] || colors.info}`,
          borderRadius: tokens.radius.md,
          padding: '12px 18px',
          fontSize: '13px',
          minWidth: 240,
          boxShadow: tokens.shadow.card,
          animation: 'toastIn 0.25s ease',
        }}>
          {t.msg}
        </div>
      ))}
      <style>{`@keyframes toastIn { from { opacity:0; transform:translateX(20px); } to { opacity:1; transform:none; } }`}</style>
    </div>
  );
}

// ─── FILTER TABS ─────────────────────────────────────────────────
export function FilterTabs({ tabs, active, onChange }) {
  return (
    <div style={{ display: 'flex', gap: 8, marginBottom: 18, flexWrap: 'wrap' }}>
      {tabs.map(t => {
        const isActive = active === t.value;
        return (
          <button key={t.value} onClick={() => onChange(t.value)} style={{
            padding: '6px 14px',
            borderRadius: '20px',
            fontFamily: tokens.fonts.mono,
            fontSize: '11px',
            cursor: 'pointer',
            border: `1px solid ${isActive ? tokens.colors.accent : tokens.colors.border}`,
            background: isActive ? tokens.colors.accent : 'transparent',
            color: isActive ? '#000' : tokens.colors.muted,
            fontWeight: isActive ? 700 : 400,
            transition: 'all 0.15s',
          }}>
            {t.label}
          </button>
        );
      })}
    </div>
  );
}

// ─── EMPTY STATE ─────────────────────────────────────────────────
export function Empty({ icon = '📭', message = 'Sin datos' }) {
  return (
    <div style={{ textAlign: 'center', padding: '48px 20px', color: tokens.colors.muted }}>
      <div style={{ fontSize: 40, marginBottom: 12 }}>{icon}</div>
      <p style={{ fontSize: 14 }}>{message}</p>
    </div>
  );
}

// ─── TABLE WRAPPER ───────────────────────────────────────────────
export function TableWrap({ title, action, children }) {
  return (
    <div style={{
      background: tokens.colors.card,
      border: `1px solid ${tokens.colors.border}`,
      borderRadius: tokens.radius.lg,
      overflow: 'hidden',
    }}>
      {(title || action) && (
        <div style={{
          padding: '16px 20px',
          borderBottom: `1px solid ${tokens.colors.border}`,
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        }}>
          <span style={{ fontSize: 15, fontWeight: 700 }}>{title}</span>
          {action}
        </div>
      )}
      {children}
    </div>
  );
}

// ─── TABLE ───────────────────────────────────────────────────────
export function Table({ columns, children }) {
  return (
    <table style={{ width: '100%', borderCollapse: 'collapse' }}>
      <thead>
        <tr>
          {columns.map(col => (
            <th key={col} style={{
              textAlign: 'left',
              padding: '12px 20px',
              fontFamily: tokens.fonts.mono,
              fontSize: '10px',
              letterSpacing: '1.5px',
              textTransform: 'uppercase',
              color: tokens.colors.muted,
              borderBottom: `1px solid ${tokens.colors.border}`,
              background: tokens.colors.surface,
            }}>
              {col}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>{children}</tbody>
    </table>
  );
}

export function TR({ children }) {
  const [hov, setHov] = useState(false);
  return (
    <tr onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)}
      style={{ background: hov ? 'rgba(255,255,255,0.02)' : 'transparent' }}>
      {children}
    </tr>
  );
}

export function TD({ children, style }) {
  return (
    <td style={{ padding: '13px 20px', fontSize: 13, borderBottom: `1px solid rgba(39,39,42,0.5)`, ...style }}>
      {children}
    </td>
  );
}

// ─── SECTION HEADER ──────────────────────────────────────────────
export function SectionHeader({ label }) {
  return (
    <div style={{
      fontFamily: tokens.fonts.mono,
      fontSize: '10px',
      letterSpacing: '2px',
      textTransform: 'uppercase',
      color: tokens.colors.muted,
      marginBottom: 12,
    }}>
      {label}
    </div>
  );
}
