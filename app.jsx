// FH Insights Pro — main app
const { useState: useAS, useEffect: useAE } = React;

const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "tier": "free",
  "theme": "light"
}/*EDITMODE-END*/;

function App() {
  const [tweaks, setTweak] = useTweaks(TWEAK_DEFAULTS);
  const [range, setRange] = useAS("30d");
  const [upgradeOpen, setUpgradeOpen] = useAS(false);
  const [chartKey, setChartKey] = useAS(0);

  const isPro = tweaks.tier === "pro";

  // Apply theme
  useAE(() => {
    document.documentElement.dataset.theme = tweaks.theme;
  }, [tweaks.theme]);

  const openUpgrade = () => setUpgradeOpen(true);
  const completeUpgrade = () => {
    setUpgradeOpen(false);
    setTweak("tier", "pro");
    // Force re-mount of chart components so animations replay on unlock
    setTimeout(() => setChartKey((k) => k + 1), 100);
  };

  const switchTier = (t) => {
    setTweak("tier", t);
    if (t === "pro") setTimeout(() => setChartKey((k) => k + 1), 100);
  };

  return (
    <div className="fh-app">
      <DashHeader
        isPro={isPro}
        onUnlock={openUpgrade}
        range={range}
        setRange={setRange}
      />

      <main className="fh-main">
        <KpiRow/>

        <div className="fh-grid" key={chartKey}>
          <div className="fh-grid-col fh-grid-col--main">
            <RevenueCard isPro={isPro} range={range}/>
            <ProductTable isPro={isPro} onUnlock={openUpgrade}/>
          </div>
          <div className="fh-grid-col fh-grid-col--side">
            <CompetitorCard isPro={isPro} onUnlock={openUpgrade}/>
            <TrendingCard isPro={isPro} onUnlock={openUpgrade}/>
          </div>
        </div>

        <div className="fh-grid fh-grid--3" key={`s-${chartKey}`}>
          <ReturnsCard isPro={isPro} onUnlock={openUpgrade}/>
          <InventoryCard isPro={isPro} onUnlock={openUpgrade}/>
          <DemographicsCard isPro={isPro} onUnlock={openUpgrade}/>
        </div>

        <div className="fh-grid fh-grid--full" key={`k-${chartKey}`}>
          <KeywordsCard isPro={isPro} onUnlock={openUpgrade}/>
        </div>

        <footer className="fh-foot">
          <div className="fh-foot-brand">FashionHero · Panel sprzedawcy</div>
          <div className="fh-mute fh-tiny">Dane aktualizowane co 24h · Demo środowisko</div>
        </footer>
      </main>

      <UpgradeModal
        open={upgradeOpen}
        onClose={() => setUpgradeOpen(false)}
        onComplete={completeUpgrade}
      />

      <TweaksPanel title="Tweaks" defaultOpen={false}>
        <TweakSection title="Stan konta">
          <TweakRadio
            label="Tier"
            value={tweaks.tier}
            onChange={switchTier}
            options={[
              { value: "free", label: "Free" },
              { value: "pro", label: "Pro" },
            ]}
          />
        </TweakSection>
        <TweakSection title="Wygląd">
          <TweakRadio
            label="Motyw"
            value={tweaks.theme}
            onChange={(v) => setTweak("theme", v)}
            options={[
              { value: "light", label: "Jasny" },
              { value: "dark", label: "Ciemny" },
            ]}
          />
        </TweakSection>
      </TweaksPanel>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App/>);
