// ─── DESIGN TOKENS ───────────────────────────────────────────────
export const tokens = {
  colors: {
    bg:       '#0a0a0b',
    surface:  '#111113',
    card:     '#18181b',
    border:   '#27272a',
    accent:   '#f5c518',
    accent2:  '#ff6b35',
    success:  '#22c55e',
    danger:   '#ef4444',
    warn:     '#f59e0b',
    text:     '#fafafa',
    muted:    '#71717a',
    subtle:   '#3f3f46',
  },
  fonts: {
    display: "'Syne', sans-serif",
    mono:    "'Space Mono', monospace",
  },
  radius: {
    sm: '6px',
    md: '10px',
    lg: '14px',
    xl: '20px',
  },
  shadow: {
    card: '0 2px 12px rgba(0,0,0,0.4)',
    modal: '0 24px 80px rgba(0,0,0,0.7)',
  },
};

export const globalCSS = `
  @import url('https://fonts.googleapis.com/css2?family=Space+Mono:wght@400;700&family=Syne:wght@400;500;600;700;800&display=swap');
  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
  html { font-size: 14px; }
  body {
    background: ${tokens.colors.bg};
    color: ${tokens.colors.text};
    font-family: ${tokens.fonts.display};
    min-height: 100vh;
    -webkit-font-smoothing: antialiased;
  }
  ::-webkit-scrollbar { width: 5px; height: 5px; }
  ::-webkit-scrollbar-track { background: ${tokens.colors.surface}; }
  ::-webkit-scrollbar-thumb { background: ${tokens.colors.border}; border-radius: 3px; }
  input, select, textarea, button { font-family: inherit; }
  button { cursor: pointer; }
  a { color: inherit; text-decoration: none; }
`;
