// Primitives + chart helpers for FH Insights Pro
// All components are exposed on window at the bottom.

const { useState, useEffect, useRef, useMemo } = React;

// ───────────────────────── Number formatting ─────────────────────────
const fmtZl = (n) => {
  if (n >= 1000000) return (n / 1000000).toFixed(2).replace(".", ",") + " mln zl";
  if (n >= 10000) return Math.round(n / 1000) + " tys. zl";
  return n.toLocaleString("pl-PL") + " zl";
};
const fmtNum = (n) => {
  if (n >= 1000000) return (n / 1000000).toFixed(1).replace(".", ",") + "M";
  if (n >= 1000) return (n / 1000).toFixed(1).replace(".", ",") + "k";
  return String(n);
};
const fmtPct = (n, digits = 1) => `${n.toFixed(digits).replace(".", ",")}%`;

// ───────────────────────── Delta pill ─────────────────────────
function Delta({ value, suffix = "%", invert = false }) {
  const positive = invert ? value < 0 : value > 0;
  const sign = value > 0 ? "+" : "";
  return (
    <span className={`fh-delta ${positive ? "is-pos" : "is-neg"}`}>
      <span className="fh-delta-arrow">{value > 0 ? "↑" : "↓"}</span>
      {sign}{value.toFixed(1).replace(".", ",")}{suffix}
    </span>
  );
}

// ───────────────────────── Pro / Free badges ─────────────────────────
function ProBadge({ size = "sm" }) {
  return <span className={`fh-pro-badge fh-pro-badge--${size}`}>Pro</span>;
}
function LockBadge() {
  return (
    <span className="fh-lock-badge">
      <svg width="10" height="12" viewBox="0 0 10 12" fill="none">
        <rect x="0.5" y="5" width="9" height="6.5" rx="1" stroke="currentColor"/>
        <path d="M2.5 5V3.5C2.5 2.12 3.62 1 5 1C6.38 1 7.5 2.12 7.5 3.5V5" stroke="currentColor" fill="none"/>
      </svg>
      Pro
    </span>
  );
}

// ───────────────────────── Sparkline ─────────────────────────
function Sparkline({ data, height = 28, stroke = "currentColor", animate = true, delay = 0 }) {
  const [progress, setProgress] = useState(animate ? 0 : 1);
  useEffect(() => {
    if (!animate) return;
    const t = setTimeout(() => setProgress(1), delay);
    return () => clearTimeout(t);
  }, [animate, delay]);

  const max = Math.max(...data);
  const min = Math.min(...data);
  const range = max - min || 1;
  const w = 80;
  const h = height;
  const points = data.map((v, i) => {
    const x = (i / (data.length - 1)) * w;
    const y = h - ((v - min) / range) * (h - 4) - 2;
    return [x, y];
  });
  const path = points.map(([x, y], i) => (i === 0 ? `M${x},${y}` : `L${x},${y}`)).join(" ");
  const area = path + ` L${w},${h} L0,${h} Z`;

  return (
    <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} className="fh-spark" style={{ overflow: "visible" }}>
      <defs>
        <linearGradient id={`sg-${stroke}`} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor={stroke} stopOpacity="0.18"/>
          <stop offset="100%" stopColor={stroke} stopOpacity="0"/>
        </linearGradient>
      </defs>
      <path d={area} fill={`url(#sg-${stroke})`} style={{ opacity: progress, transition: "opacity 600ms ease" }}/>
      <path
        d={path}
        fill="none"
        stroke={stroke}
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
        style={{
          strokeDasharray: 200,
          strokeDashoffset: (1 - progress) * 200,
          transition: "stroke-dashoffset 900ms cubic-bezier(.4,0,.2,1)",
        }}
      />
    </svg>
  );
}

// ───────────────────────── Big area chart ─────────────────────────
function AreaChart({ data, height = 180, animate = true, locked = false }) {
  const [progress, setProgress] = useState(animate ? 0 : 1);
  useEffect(() => {
    if (!animate || locked) return;
    const t = setTimeout(() => setProgress(1), 100);
    return () => clearTimeout(t);
  }, [animate, locked]);

  const w = 600;
  const h = height;
  const max = Math.max(...data);
  const min = Math.min(...data) * 0.6;
  const range = max - min || 1;
  const points = data.map((v, i) => {
    const x = (i / (data.length - 1)) * w;
    const y = h - ((v - min) / range) * (h - 16) - 8;
    return [x, y];
  });
  const path = points.map(([x, y], i) => (i === 0 ? `M${x},${y}` : `L${x},${y}`)).join(" ");
  const area = path + ` L${w},${h} L0,${h} Z`;

  // Gridlines
  const grid = [0.25, 0.5, 0.75].map((p) => h * p);

  return (
    <svg width="100%" viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="none" className="fh-area-chart" style={{ height }}>
      <defs>
        <linearGradient id="ac-fill" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor="var(--accent)" stopOpacity="0.22"/>
          <stop offset="100%" stopColor="var(--accent)" stopOpacity="0"/>
        </linearGradient>
      </defs>
      {grid.map((y, i) => (
        <line key={i} x1="0" x2={w} y1={y} y2={y} stroke="var(--border)" strokeDasharray="2 4"/>
      ))}
      <path
        d={area}
        fill="url(#ac-fill)"
        style={{ opacity: progress, transition: "opacity 700ms ease" }}
      />
      <path
        d={path}
        fill="none"
        stroke="var(--accent)"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        style={{
          strokeDasharray: 1200,
          strokeDashoffset: (1 - progress) * 1200,
          transition: "stroke-dashoffset 1100ms cubic-bezier(.4,0,.2,1)",
        }}
      />
      {/* Last point dot */}
      {points.length > 0 && (
        <circle
          cx={points[points.length - 1][0]}
          cy={points[points.length - 1][1]}
          r="4"
          fill="var(--accent)"
          style={{ opacity: progress, transition: "opacity 600ms ease 800ms" }}
        />
      )}
    </svg>
  );
}

// ───────────────────────── Bar chart (horizontal) ─────────────────────────
function HBars({ items, max, animate = true, valueLabel }) {
  const [progress, setProgress] = useState(animate ? 0 : 1);
  useEffect(() => {
    if (!animate) return;
    const t = setTimeout(() => setProgress(1), 50);
    return () => clearTimeout(t);
  }, [animate]);

  const top = max ?? Math.max(...items.map((i) => i.value));
  return (
    <div className="fh-hbars">
      {items.map((item, idx) => (
        <div key={idx} className="fh-hbar-row">
          <div className="fh-hbar-label">{item.label}</div>
          <div className="fh-hbar-track">
            <div
              className="fh-hbar-fill"
              style={{
                width: `${progress * (item.value / top) * 100}%`,
                transition: `width 800ms cubic-bezier(.4,0,.2,1) ${idx * 50}ms`,
                background: item.color || "var(--accent)",
              }}
            />
          </div>
          <div className="fh-hbar-value">{valueLabel ? valueLabel(item) : `${item.value}%`}</div>
        </div>
      ))}
    </div>
  );
}

// ───────────────────────── Donut ─────────────────────────
function Donut({ data, size = 140, thickness = 18, animate = true }) {
  const [progress, setProgress] = useState(animate ? 0 : 1);
  useEffect(() => {
    if (!animate) return;
    const t = setTimeout(() => setProgress(1), 100);
    return () => clearTimeout(t);
  }, [animate]);

  const total = data.reduce((s, d) => s + d.value, 0);
  const r = size / 2 - thickness / 2;
  const c = 2 * Math.PI * r;
  let offset = 0;
  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="fh-donut">
      <g transform={`translate(${size / 2},${size / 2}) rotate(-90)`}>
        {data.map((d, i) => {
          const frac = d.value / total;
          const dash = c * frac * progress;
          const gap = c - dash;
          const el = (
            <circle
              key={i}
              r={r}
              fill="none"
              stroke={d.color}
              strokeWidth={thickness}
              strokeDasharray={`${dash} ${gap}`}
              strokeDashoffset={-offset}
              style={{ transition: `stroke-dasharray 800ms cubic-bezier(.4,0,.2,1) ${i * 80}ms` }}
            />
          );
          offset += c * frac;
          return el;
        })}
      </g>
    </svg>
  );
}

// ───────────────────────── Locked overlay ─────────────────────────
function LockedOverlay({ title, subtitle, onUnlock, height, compact = false }) {
  return (
    <div className="fh-locked-wrap" style={height ? { minHeight: height } : null}>
      <div className="fh-locked-blur" aria-hidden="true">
        {/* faux-data placeholder */}
        <div className="fh-faux-bars">
          {[...Array(7)].map((_, i) => (
            <div key={i} className="fh-faux-bar" style={{ height: `${30 + Math.sin(i * 1.7) * 30 + 30}%` }}/>
          ))}
        </div>
      </div>
      <div className={`fh-locked-card ${compact ? "is-compact" : ""}`}>
        <div className="fh-locked-icon">
          <svg width="20" height="22" viewBox="0 0 20 22" fill="none">
            <rect x="2" y="9" width="16" height="12" rx="2" stroke="currentColor" strokeWidth="1.6"/>
            <path d="M5 9V6C5 3.24 7.24 1 10 1C12.76 1 15 3.24 15 6V9" stroke="currentColor" strokeWidth="1.6" fill="none"/>
            <circle cx="10" cy="14.5" r="1.4" fill="currentColor"/>
          </svg>
        </div>
        <div className="fh-locked-title">{title}</div>
        {subtitle ? <div className="fh-locked-sub">{subtitle}</div> : null}
        <button className="fh-btn fh-btn--primary fh-locked-cta" onClick={onUnlock}>
          Odblokuj z Pro
          <span className="fh-arrow">→</span>
        </button>
      </div>
    </div>
  );
}

// ───────────────────────── Card shell ─────────────────────────
function Card({ title, eyebrow, action, children, className = "", noPad = false, locked = false, onUnlock, lockedSub }) {
  return (
    <section className={`fh-card ${noPad ? "is-flat" : ""} ${locked ? "is-locked" : ""} ${className}`}>
      {(title || eyebrow || action) && (
        <header className="fh-card-head">
          <div>
            {eyebrow ? <div className="fh-eyebrow">{eyebrow}</div> : null}
            {title ? (
              <h3 className="fh-card-title">
                {title}
                {locked ? <LockBadge/> : null}
              </h3>
            ) : null}
          </div>
          {action ? <div className="fh-card-action">{action}</div> : null}
        </header>
      )}
      <div className="fh-card-body">
        {locked ? <LockedOverlay title="Funkcja Pro" subtitle={lockedSub} onUnlock={onUnlock}/> : children}
      </div>
    </section>
  );
}

// ───────────────────────── KPI Tile ─────────────────────────
function KpiTile({ label, value, delta, deltaSuffix = "%", suffix, invert, prefix }) {
  return (
    <div className="fh-kpi">
      <div className="fh-kpi-label">{label}</div>
      <div className="fh-kpi-value">
        {prefix}{value}{suffix}
      </div>
      {typeof delta === "number" ? <Delta value={delta} suffix={deltaSuffix} invert={invert}/> : null}
    </div>
  );
}

// ───────────────────────── Segmented ─────────────────────────
function Segmented({ options, value, onChange, size = "md" }) {
  return (
    <div className={`fh-seg fh-seg--${size}`}>
      {options.map((o) => (
        <button
          key={o.value}
          className={`fh-seg-btn ${value === o.value ? "is-active" : ""}`}
          onClick={() => onChange(o.value)}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}

Object.assign(window, {
  fmtZl, fmtNum, fmtPct,
  Delta, ProBadge, LockBadge,
  Sparkline, AreaChart, HBars, Donut,
  LockedOverlay, Card, KpiTile, Segmented,
});
