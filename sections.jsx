// FH Insights Pro — dashboard sections
// Each section accepts { isPro, onUnlock } and gates content behind the Pro flag.

const { useState: useS, useMemo: useM } = React;

// ───────────────────────── HEADER ─────────────────────────
function DashHeader({ isPro, onUnlock, range, setRange, onOpenTweaks }) {
  return (
    <header className="fh-header">
      <div className="fh-header-announcement">
        Panel sprzedawcy · Free Shipping na zamówieniach powyżej 299 zl · Łatwe zwroty
      </div>
      <div className="fh-header-nav">
        <div className="fh-header-brand">
          <div className="fh-logo-word">FashionHero</div>
        </div>
        <nav className="fh-header-links">
          <a className="fh-nav-link is-active">Dashboard</a>
          <a className="fh-nav-link">Produkty</a>
          <a className="fh-nav-link">Zamówienia</a>
          <a className="fh-nav-link">Ustawienia</a>
        </nav>
        <div className="fh-header-meta">
          <span className="fh-mute fh-tiny">{SELLER.name}</span>
          <ProBadge/>
        </div>
      </div>
      <div className="fh-header-row">
        <div className="fh-header-titles">
          <div className="fh-header-eyebrow">Insights</div>
          <h1 className="fh-header-title">
            {isPro ? "Pełny dashboard" : "Twój dashboard"}
            {isPro ? <span className="fh-pro-inline">Pro</span> : <span className="fh-free-inline">Free</span>}
          </h1>
        </div>
        <div className="fh-header-actions">
          <Segmented
            value={range}
            onChange={(v) => { posthog.capture("date_range_changed", { range: v, previous_range: range }); setRange(v); }}
            options={[
              { value: "7d", label: "7 dni" },
              { value: "30d", label: "30 dni" },
              { value: "90d", label: "90 dni" },
              { value: "ytd", label: "YTD" },
            ]}
          />
          {!isPro && (
            <button className="fh-btn fh-btn--primary fh-header-upgrade" onClick={onUnlock}>
              Odblokuj Pro · 99 zl/mies
            </button>
          )}
        </div>
      </div>
    </header>
  );
}

// ───────────────────────── KPI ROW ─────────────────────────
function KpiRow() {
  const k = KPIS_FREE;
  return (
    <div className="fh-kpi-row">
      <KpiTile label={k.revenue.label} value={fmtZl(k.revenue.value)} delta={k.revenue.delta}/>
      <KpiTile label={k.orders.label} value={k.orders.value.toLocaleString("pl-PL")} delta={k.orders.delta}/>
      <KpiTile label={k.units.label} value={k.units.value.toLocaleString("pl-PL")} delta={k.units.delta}/>
      <KpiTile label={k.returns.label} value={k.returns.value} suffix="%" delta={k.returns.delta} invert/>
    </div>
  );
}

// ───────────────────────── REVENUE CHART ─────────────────────────
function RevenueCard({ isPro, range }) {
  const [view, setView] = useS("revenue");
  return (
    <Card
      eyebrow="Sprzedaż"
      title="Przychód brutto"
      action={
        <Segmented
          size="sm"
          value={view}
          onChange={(v) => { posthog.capture("revenue_view_changed", { view: v, previous_view: view }); setView(v); }}
          options={[
            { value: "revenue", label: "Przychód" },
            { value: "orders", label: "Zamówienia" },
          ]}
        />
      }
    >
      <div className="fh-revenue-summary">
        <div>
          <div className="fh-eyebrow">Razem · {range}</div>
          <div className="fh-big-number">{fmtZl(742810)}</div>
          <div className="fh-revenue-meta">
            <Delta value={12.4}/>
            <span className="fh-mute">vs. poprzedni okres</span>
          </div>
        </div>
        <div className="fh-revenue-side">
          <div className="fh-mini-stat">
            <div className="fh-mini-stat-label">Średnia dzienna</div>
            <div className="fh-mini-stat-value">{fmtZl(24760)}</div>
          </div>
          <div className="fh-mini-stat">
            <div className="fh-mini-stat-label">Prowizja FH (22%)</div>
            <div className="fh-mini-stat-value">{fmtZl(163418)}</div>
          </div>
          <div className="fh-mini-stat">
            <div className="fh-mini-stat-label">Wpływ netto</div>
            <div className="fh-mini-stat-value">{fmtZl(579392)}</div>
          </div>
        </div>
      </div>
      <AreaChart data={DAILY_REVENUE} height={180}/>
      <div className="fh-axis">
        <span>06 kwi</span><span>13 kwi</span><span>20 kwi</span><span>27 kwi</span><span>04 maj</span>
      </div>
    </Card>
  );
}

// ───────────────────────── PER-PRODUCT TABLE ─────────────────────────
function ProductTable({ isPro, onUnlock }) {
  const [q, setQ] = useS("");
  const [sort, setSort] = useS("revenue");
  const [dir, setDir] = useS("desc");
  const visible = useM(() => {
    let list = PRODUCTS.filter((p) => (p.name + " " + p.color).toLowerCase().includes(q.toLowerCase()));
    list = [...list].sort((a, b) => {
      const av = a[sort]; const bv = b[sort];
      return dir === "desc" ? bv - av : av - bv;
    });
    return list;
  }, [q, sort, dir]);

  const toggleSort = (k) => {
    const newDir = sort === k ? (dir === "desc" ? "asc" : "desc") : "desc";
    posthog.capture("product_table_sorted", { column: k, direction: newDir });
    if (sort === k) setDir(newDir);
    else { setSort(k); setDir("desc"); }
  };
  const SortHead = ({ k, children, align }) => (
    <th className={`fh-th ${align ? `fh-th--${align}` : ""} ${sort === k ? "is-active" : ""}`} onClick={() => toggleSort(k)}>
      <span>{children}</span>
      <span className="fh-sort-arrow">{sort === k ? (dir === "desc" ? "↓" : "↑") : "↕"}</span>
    </th>
  );

  return (
    <Card
      eyebrow="Produkty"
      title="Wyniki per model"
      action={
        <div className="fh-table-tools">
          <div className="fh-search">
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <circle cx="6" cy="6" r="4.5" stroke="currentColor" strokeWidth="1.4"/>
              <line x1="9.5" y1="9.5" x2="13" y2="13" stroke="currentColor" strokeWidth="1.4"/>
            </svg>
            <input
              value={q}
              onChange={(e) => { setQ(e.target.value); if (e.target.value.length > 1) posthog.capture("product_searched", { query_length: e.target.value.length }); }}
              placeholder="Szukaj produktu..."
            />
          </div>
        </div>
      }
      noPad
    >
      <div className="fh-table-wrap">
        <table className="fh-table">
          <thead>
            <tr>
              <th className="fh-th">Produkt</th>
              <SortHead k="units" align="right">Sprzedaż</SortHead>
              <SortHead k="revenue" align="right">Przychód</SortHead>
              <th className="fh-th fh-th--right fh-th-pro">
                Konwersja {!isPro && <LockBadge/>}
              </th>
              <th className="fh-th fh-th--right fh-th-pro">
                Zwroty {!isPro && <LockBadge/>}
              </th>
              <th className="fh-th fh-th--right fh-th-pro">
                Trend {!isPro && <LockBadge/>}
              </th>
            </tr>
          </thead>
          <tbody>
            {visible.map((p, i) => (
              <tr key={p.id} className="fh-tr">
                <td className="fh-td">
                  <div className="fh-product-cell">
                    <div className="fh-product-thumb" style={{ background: thumbColor(p.color) }}>
                      <span>{p.name.split(" ").map(s => s[0]).join("").slice(0,2)}</span>
                    </div>
                    <div>
                      <div className="fh-product-name">{p.name}</div>
                      <div className="fh-product-sub">{p.color} · {fmtZl(p.price)}</div>
                    </div>
                  </div>
                </td>
                <td className="fh-td fh-td--right">
                  <div className="fh-cell-strong">{p.units}</div>
                  <div className="fh-cell-sub">szt.</div>
                </td>
                <td className="fh-td fh-td--right">
                  <div className="fh-cell-strong">{fmtZl(p.revenue)}</div>
                  <div className="fh-cell-sub">{fmtZl(Math.round(p.revenue * 0.78))} netto</div>
                </td>
                <td className="fh-td fh-td--right fh-td-pro">
                  {isPro ? (
                    <>
                      <div className="fh-cell-strong">{fmtPct(p.conversion)}</div>
                      <div className="fh-cell-sub">{fmtNum(p.views)} wyświetleń</div>
                    </>
                  ) : <BlurredCell/>}
                </td>
                <td className="fh-td fh-td--right fh-td-pro">
                  {isPro ? (
                    <>
                      <div className={`fh-cell-strong ${p.returnRate > 35 ? "is-warn" : ""}`}>
                        {p.returnRate}%
                      </div>
                      <div className="fh-cell-sub">{p.returns} zwrotów</div>
                    </>
                  ) : <BlurredCell/>}
                </td>
                <td className="fh-td fh-td--right fh-td-pro">
                  {isPro ? (
                    <Sparkline
                      data={p.trend}
                      stroke={p.trend[p.trend.length-1] > p.trend[0] ? "var(--ok)" : "var(--danger)"}
                      delay={i * 60}
                    />
                  ) : <BlurredCell width={60}/>}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {!isPro && (
          <div className="fh-table-cta">
            <div>
              <strong>Odblokuj pełne dane per-model</strong>
              <span className="fh-mute"> · konwersja, zwroty, trendy 12 mies.</span>
            </div>
            <button className="fh-btn fh-btn--primary" onClick={onUnlock}>Odblokuj Pro <span className="fh-arrow">→</span></button>
          </div>
        )}
      </div>
    </Card>
  );
}

function BlurredCell({ width = 40 }) {
  return (
    <div className="fh-blur-cell" style={{ width }}>
      <div className="fh-blur-cell-bar" style={{ width: `${50 + Math.random() * 40}%` }}/>
    </div>
  );
}

const thumbColor = (name) => {
  const map = {
    "Jet Black": "linear-gradient(135deg,#1a1a1a,#0a0a0a)",
    "Forest Green": "linear-gradient(135deg,#2a4a3a,#1a2e22)",
    "Storm Blue": "linear-gradient(135deg,#3a4a6a,#1f2a45)",
    "Black": "linear-gradient(135deg,#222,#0a0a0a)",
    "Triple Black": "linear-gradient(135deg,#1a1a1a,#000)",
    "Washed Black": "linear-gradient(135deg,#3a3736,#1f1c1b)",
    "Cement": "linear-gradient(135deg,#a8a39a,#7a766f)",
  };
  return map[name] || "linear-gradient(135deg,#888,#555)";
};

// ───────────────────────── COMPETITOR PRICING ─────────────────────────
function CompetitorCard({ isPro, onUnlock }) {
  return (
    <Card
      eyebrow="Rynek"
      title="Ceny konkurencji"
      action={<span className="fh-mute fh-tiny">Aktualizacja co 24h</span>}
      locked={!isPro}
      onUnlock={onUnlock}
      lockedSub="Średnie ceny w Twoich kategoriach + pozycja vs. konkurencja"
    >
      <div className="fh-comp-list">
        {COMPETITORS.map((c, i) => (
          <div key={i} className="fh-comp-row">
            <div className="fh-comp-head">
              <div className="fh-comp-name">{c.category}</div>
              <div className="fh-comp-stat">
                <span className="fh-mute fh-tiny">{c.sellers} sprzedawców</span>
                <span className={`fh-comp-trend ${c.trend === "up" ? "is-up" : "is-down"}`}>
                  {c.trend === "up" ? "↗" : "↘"} {c.delta}
                </span>
              </div>
            </div>
            <div className="fh-comp-track">
              <div className="fh-comp-range">
                <span className="fh-mute fh-tiny">{fmtZl(c.marketLow)}</span>
                <div className="fh-comp-bar">
                  <div className="fh-comp-bar-marker fh-comp-marker-avg" style={{ left: "50%" }}>
                    <span>śr. {fmtZl(c.marketAvg)}</span>
                  </div>
                  <div className="fh-comp-bar-marker fh-comp-marker-you" style={{ left: `${c.position * 100}%` }}>
                    <span>Ty {fmtZl(c.yourAvg)}</span>
                  </div>
                </div>
                <span className="fh-mute fh-tiny">{fmtZl(c.marketHigh)}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
}

// ───────────────────────── TRENDING CATEGORIES ─────────────────────────
function TrendingCard({ isPro, onUnlock }) {
  return (
    <Card
      eyebrow="Marketplace"
      title="Trendujące kategorie"
      action={<span className="fh-mute fh-tiny">30 dni</span>}
      locked={!isPro}
      onUnlock={onUnlock}
      lockedSub="Wzrost wyszukiwań i dopasowanie do Twojego asortymentu"
    >
      <div className="fh-trend-list">
        {TRENDING.map((t, i) => (
          <div key={i} className="fh-trend-row">
            <div className="fh-trend-rank">{String(i + 1).padStart(2, "0")}</div>
            <div className="fh-trend-body">
              <div className="fh-trend-name">
                {t.name}
                {t.hot && <span className="fh-trend-hot">↑ Hot</span>}
              </div>
              <div className="fh-trend-meta">
                <span className="fh-mute fh-tiny">{fmtNum(t.volume)} wyszukiwań</span>
                <span className={`fh-fit-pill fh-fit-pill--${t.fit}`}>
                  Dopasowanie: {t.fit === "high" ? "wysokie" : t.fit === "med" ? "średnie" : "niskie"}
                </span>
              </div>
            </div>
            <div className="fh-trend-growth">+{t.growth}%</div>
          </div>
        ))}
      </div>
    </Card>
  );
}

// ───────────────────────── RETURNS ─────────────────────────
function ReturnsCard({ isPro, onUnlock }) {
  const colors = ["#c97a4a", "#7a8a6a", "#8a7a9a", "#b8a878", "#9a6a6a"];
  const items = RETURN_REASONS.map((r, i) => ({
    label: r.reason,
    value: r.pct,
    color: colors[i],
    count: r.count,
  }));
  return (
    <Card
      eyebrow="Zwroty"
      title="Powody zwrotów"
      action={<span className="fh-tag fh-tag--warn">38% wskaźnik</span>}
      locked={!isPro}
      onUnlock={onUnlock}
      lockedSub="Pełna analiza powodów zwrotów per produkt i kategoria"
    >
      <div className="fh-returns-grid">
        <div className="fh-returns-donut">
          <Donut
            data={items.map((i) => ({ value: i.value, color: i.color }))}
            size={160}
            thickness={20}
          />
          <div className="fh-returns-donut-center">
            <div className="fh-returns-donut-num">742</div>
            <div className="fh-mute fh-tiny">zwrotów / 30d</div>
          </div>
        </div>
        <div className="fh-returns-legend">
          {items.map((it, i) => (
            <div key={i} className="fh-legend-row">
              <span className="fh-legend-dot" style={{ background: it.color }}/>
              <span className="fh-legend-label">{it.label}</span>
              <span className="fh-legend-val">{it.value}%</span>
              <span className="fh-mute fh-tiny">({it.count})</span>
            </div>
          ))}
        </div>
      </div>
    </Card>
  );
}

// ───────────────────────── INVENTORY ─────────────────────────
function InventoryCard({ isPro, onUnlock }) {
  return (
    <Card
      eyebrow="Magazyn"
      title="Stany krytyczne"
      action={<span className="fh-tag fh-tag--warn">2 alerty</span>}
      locked={!isPro}
      onUnlock={onUnlock}
      lockedSub="Predykcja wyczerpania zapasów i alerty na podstawie tempa sprzedaży"
    >
      <div className="fh-inv-list">
        {INVENTORY_ALERTS.map((a) => (
          <div key={a.id} className={`fh-inv-row fh-inv--${a.status}`}>
            <div className={`fh-inv-status fh-inv-status--${a.status}`}/>
            <div className="fh-inv-body">
              <div className="fh-inv-name">{a.name}</div>
              <div className="fh-inv-sub">{a.color}</div>
            </div>
            <div className="fh-inv-stats">
              <div className="fh-inv-stat">
                <div className="fh-inv-stat-num">{a.stock}</div>
                <div className="fh-mute fh-tiny">w magazynie</div>
              </div>
              <div className="fh-inv-stat">
                <div className="fh-inv-stat-num">{a.daysLeft}d</div>
                <div className="fh-mute fh-tiny">do wyczerp.</div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
}

// ───────────────────────── DEMOGRAPHICS ─────────────────────────
function DemographicsCard({ isPro, onUnlock }) {
  const [tab, setTab] = useS("age");
  return (
    <Card
      eyebrow="Klienci"
      title="Demografia kupujących"
      action={
        <Segmented
          size="sm"
          value={tab}
          onChange={(v) => { posthog.capture("demographics_tab_changed", { tab: v, previous_tab: tab }); setTab(v); }}
          options={[
            { value: "age", label: "Wiek" },
            { value: "gender", label: "Płeć" },
            { value: "city", label: "Miasta" },
          ]}
        />
      }
      locked={!isPro}
      onUnlock={onUnlock}
      lockedSub="Wiek, płeć, miasta — segmentacja Twoich kupujących"
    >
      {tab === "age" && (
        <HBars
          items={DEMOGRAPHICS.age.map((a) => ({ label: a.range, value: a.pct }))}
          max={45}
          valueLabel={(i) => `${i.value}%`}
        />
      )}
      {tab === "gender" && (
        <HBars
          items={DEMOGRAPHICS.gender.map((a, i) => ({
            label: a.label,
            value: a.pct,
            color: ["var(--accent)", "var(--accent-2)", "var(--mute)"][i],
          }))}
          max={70}
        />
      )}
      {tab === "city" && (
        <HBars
          items={DEMOGRAPHICS.cities.map((a) => ({ label: a.name, value: a.pct }))}
          max={40}
        />
      )}
    </Card>
  );
}

// ───────────────────────── KEYWORDS ─────────────────────────
function KeywordsCard({ isPro, onUnlock }) {
  return (
    <Card
      eyebrow="Wyszukiwarka"
      title="Słowa kluczowe"
      action={<span className="fh-mute fh-tiny">Pozycja w SERP</span>}
      locked={!isPro}
      onUnlock={onUnlock}
      lockedSub="Wydajność słów kluczowych w wyszukiwarce FashionHero"
      noPad
    >
      <div className="fh-kw-table">
        <div className="fh-kw-head">
          <div>Fraza</div>
          <div className="fh-kw-num">Wyświetl.</div>
          <div className="fh-kw-num">Klik.</div>
          <div className="fh-kw-num">CTR</div>
          <div className="fh-kw-num">Poz.</div>
        </div>
        {KEYWORDS.map((k, i) => (
          <div key={i} className="fh-kw-row">
            <div className="fh-kw-term">"{k.term}"</div>
            <div className="fh-kw-num">{fmtNum(k.impressions)}</div>
            <div className="fh-kw-num">{fmtNum(k.clicks)}</div>
            <div className="fh-kw-num">{k.ctr}%</div>
            <div className="fh-kw-num">
              <span className={`fh-pos fh-pos--${k.position < 3 ? "good" : k.position < 6 ? "med" : "bad"}`}>
                {k.position}
              </span>
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
}

Object.assign(window, {
  DashHeader, KpiRow, RevenueCard, ProductTable,
  CompetitorCard, TrendingCard, ReturnsCard,
  InventoryCard, DemographicsCard, KeywordsCard,
});
