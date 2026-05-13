// Upgrade flow — paywall modal with multi-step checkout
const { useState: useUS, useEffect: useUE } = React;

function UpgradeModal({ open, onClose, onComplete }) {
  const [step, setStep] = useUS("intro"); // intro -> payment -> processing -> success
  const [card, setCard] = useUS({ name: "", number: "", exp: "", cvc: "" });
  const [errors, setErrors] = useUS({});

  useUE(() => {
    if (open) {
      setStep("intro");
      setCard({ name: "", number: "", exp: "", cvc: "" });
      setErrors({});
    }
  }, [open]);

  useUE(() => {
    if (step === "processing") {
      posthog.capture("upgrade_completed", { plan: "pro_monthly", amount_pln: 99 });
      const t = setTimeout(() => setStep("success"), 1800);
      return () => clearTimeout(t);
    }
  }, [step]);

  if (!open) return null;

  const fmtCard = (v) => v.replace(/\D/g, "").slice(0, 16).replace(/(.{4})/g, "$1 ").trim();
  const fmtExp = (v) => {
    const c = v.replace(/\D/g, "").slice(0, 4);
    if (c.length < 3) return c;
    return c.slice(0, 2) + "/" + c.slice(2);
  };

  const validate = () => {
    const e = {};
    if (!card.name.trim()) e.name = "Wymagane";
    if (card.number.replace(/\s/g, "").length < 16) e.number = "16 cyfr";
    if (!/^\d{2}\/\d{2}$/.test(card.exp)) e.exp = "MM/RR";
    if (card.cvc.length < 3) e.cvc = "3 cyfry";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  return (
    <div className="fh-modal-backdrop" onClick={() => { posthog.capture("upgrade_modal_dismissed", { step }); onClose(); }}>
      <div className="fh-modal" onClick={(e) => e.stopPropagation()}>
        <button className="fh-modal-close" onClick={() => { posthog.capture("upgrade_modal_dismissed", { step }); onClose(); }} aria-label="Zamknij">×</button>

        {step === "intro" && (
          <div className="fh-modal-body">
            <div className="fh-modal-hero">
              <div className="fh-modal-eyebrow">FH Insights <ProBadge size="md"/></div>
              <h2 className="fh-modal-title">
                Sprzedawaj <em>mądrzej</em>,<br/>nie ciężej.
              </h2>
              <p className="fh-modal-sub">
                Pełne statystyki marketplace'u, ceny konkurencji i trendy w czasie rzeczywistym.
                Bez Excela.
              </p>
            </div>
            <ul className="fh-modal-features">
              <li><span className="fh-check">✓</span> Per-model breakdown — konwersja, zwroty, trendy 12 mies.</li>
              <li><span className="fh-check">✓</span> Ceny konkurencji w Twoich kategoriach (aktual. 24h)</li>
              <li><span className="fh-check">✓</span> Trendujące kategorie z dopasowaniem do asortymentu</li>
              <li><span className="fh-check">✓</span> Analiza zwrotów — powody, produkty, kategorie</li>
              <li><span className="fh-check">✓</span> Predykcja stanów magazynowych</li>
              <li><span className="fh-check">✓</span> Demografia kupujących + słowa kluczowe</li>
            </ul>
            <div className="fh-modal-pricing">
              <div className="fh-modal-price-card">
                <div className="fh-modal-price-eyebrow">Plan miesięczny</div>
                <div className="fh-modal-price">
                  <span className="fh-modal-price-num">99</span>
                  <span className="fh-modal-price-unit">zl / mies.</span>
                </div>
                <div className="fh-mute fh-tiny">+ 22% prowizja od transakcji bez zmian</div>
              </div>
              <button className="fh-btn fh-btn--primary fh-btn--lg" onClick={() => { posthog.capture("upgrade_modal_step_viewed", { step: "payment" }); setStep("payment"); }}>
                Kontynuuj <span className="fh-arrow">→</span>
              </button>
            </div>
            <div className="fh-modal-foot fh-mute fh-tiny">
              Subskrypcję możesz anulować w dowolnym momencie. Pierwszy pełny miesiąc dostępu po opłaceniu.
            </div>
          </div>
        )}

        {step === "payment" && (
          <div className="fh-modal-body">
            <div className="fh-modal-step">Krok 2 z 3 · Płatność</div>
            <h2 className="fh-modal-title fh-modal-title--sm">Dane karty</h2>
            <div className="fh-modal-summary">
              <div>
                <div className="fh-mute fh-tiny">FH Insights Pro · miesięcznie</div>
                <div className="fh-modal-summary-name">{SELLER.name}</div>
              </div>
              <div className="fh-modal-summary-price">99,00 zl</div>
            </div>
            <div className="fh-form">
              <label className="fh-field">
                <span className="fh-field-label">Imię i nazwisko</span>
                <input
                  className={errors.name ? "is-error" : ""}
                  value={card.name}
                  onChange={(e) => setCard({ ...card, name: e.target.value })}
                  placeholder="Jan Kowalski"
                />
                {errors.name && <span className="fh-field-error">{errors.name}</span>}
              </label>
              <label className="fh-field">
                <span className="fh-field-label">Numer karty</span>
                <div className="fh-input-with-icon">
                  <input
                    className={errors.number ? "is-error" : ""}
                    value={card.number}
                    onChange={(e) => setCard({ ...card, number: fmtCard(e.target.value) })}
                    placeholder="0000 0000 0000 0000"
                    inputMode="numeric"
                  />
                  <span className="fh-card-icon">▭</span>
                </div>
                {errors.number && <span className="fh-field-error">{errors.number}</span>}
              </label>
              <div className="fh-field-row">
                <label className="fh-field">
                  <span className="fh-field-label">Data ważności</span>
                  <input
                    className={errors.exp ? "is-error" : ""}
                    value={card.exp}
                    onChange={(e) => setCard({ ...card, exp: fmtExp(e.target.value) })}
                    placeholder="MM/RR"
                    inputMode="numeric"
                  />
                  {errors.exp && <span className="fh-field-error">{errors.exp}</span>}
                </label>
                <label className="fh-field">
                  <span className="fh-field-label">CVC</span>
                  <input
                    className={errors.cvc ? "is-error" : ""}
                    value={card.cvc}
                    onChange={(e) => setCard({ ...card, cvc: e.target.value.replace(/\D/g, "").slice(0, 4) })}
                    placeholder="123"
                    inputMode="numeric"
                  />
                  {errors.cvc && <span className="fh-field-error">{errors.cvc}</span>}
                </label>
              </div>
            </div>
            <div className="fh-modal-actions">
              <button className="fh-btn fh-btn--ghost" onClick={() => setStep("intro")}>← Wstecz</button>
              <button
                className="fh-btn fh-btn--primary fh-btn--lg"
                onClick={() => { if (validate()) setStep("processing"); }}
              >
                Zapłać 99 zl
              </button>
            </div>
            <div className="fh-modal-foot fh-mute fh-tiny">
              🔒 Płatność zabezpieczona. Demo — żadne dane nie są przesyłane.
            </div>
          </div>
        )}

        {step === "processing" && (
          <div className="fh-modal-body fh-modal-center">
            <div className="fh-spinner"/>
            <h2 className="fh-modal-title fh-modal-title--sm">Przetwarzanie płatności</h2>
            <div className="fh-mute">Sekundka...</div>
          </div>
        )}

        {step === "success" && (
          <div className="fh-modal-body fh-modal-center">
            <div className="fh-success-ring">
              <svg viewBox="0 0 60 60" width="60" height="60">
                <circle cx="30" cy="30" r="28" stroke="var(--accent)" strokeWidth="2" fill="none" className="fh-ring-circle"/>
                <path d="M18 30 L27 39 L43 22" stroke="var(--accent)" strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" className="fh-ring-check"/>
              </svg>
            </div>
            <h2 className="fh-modal-title fh-modal-title--sm">Witaj w Pro</h2>
            <div className="fh-modal-success-sub">
              Subskrypcja aktywna. Dashboard się odświeża z pełnymi danymi.
            </div>
            <button className="fh-btn fh-btn--primary fh-btn--lg" onClick={onComplete}>
              Zobacz dashboard <span className="fh-arrow">→</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

Object.assign(window, { UpgradeModal });
