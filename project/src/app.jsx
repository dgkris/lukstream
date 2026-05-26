// Lukstream — App routing & tweaks

const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "accent": "#C8541C",
  "accent2": "#7A1F1F",
  "background": "#FBF8F2",
  "density": "comfortable"
}/*EDITMODE-END*/;

function App() {
  const [screen, setScreen] = useState('dashboard');
  const [range, setRange] = useState('Last 30 days');
  const [t, setTweak] = useTweaks(TWEAK_DEFAULTS);

  // Apply tweak vars
  useEffect(() => {
    const root = document.documentElement;
    root.style.setProperty('--accent', t.accent);
    root.style.setProperty('--accent-2', t.accent2);
    root.style.setProperty('--bg', t.background);
  }, [t.accent, t.accent2, t.background]);

  // Soft accent backgrounds — derived
  useEffect(() => {
    const root = document.documentElement;
    // derive accent-tint and accent-soft as alpha of accent
    root.style.setProperty('--accent-tint', t.accent + '14');
    root.style.setProperty('--accent-soft', t.accent + '28');
  }, [t.accent]);

  const screens = {
    dashboard: <DashboardScreen onNavigate={setScreen} />,
    publishers: <PublishersScreen />,
    widgets: <WidgetsScreen />,
    preview: <WidgetPreviewScreen />,
    sellers: <SellersScreen />,
    merchants: <MerchantsScreen />,
    affiliates: <AffiliatesScreen />,
    streams: <StreamsScreen />,
    categories: <CategoriesScreen />,
    celebrities: <CelebritiesScreen />,
    looks: <LooksScreen />,
    products: <ProductsScreen />,
    analytics: <AnalyticsScreen />,
    conversions: <ConversionsScreen />,
    health: <HealthScreen />,
    users: <UsersScreen />,
    audit: <AuditScreen />,
    settings: <SettingsScreen />,
  };

  return (
    <div className="lk-app" data-screen-label={screen}>
      <Sidebar current={screen} onNavigate={setScreen} />
      <main className="lk-main">
        <Header current={screen} range={range} onRangeChange={setRange} />
        <div className="lk-main-body">
          {screens[screen]}
        </div>
      </main>

      <ToastContainer />
      <TweaksPanel>
        <TweakSection label="Jump to screen" />
        <TweakSelect label="Screen" value={screen} onChange={setScreen}
          options={[
            { value: 'dashboard', label: 'Dashboard' },
            { value: 'analytics', label: 'Analytics' },
            { value: 'conversions', label: 'Conversions' },
            { value: 'publishers', label: 'Publishers' },
            { value: 'widgets', label: 'Widgets' },
            { value: 'preview', label: 'Widget Preview' },
            { value: 'streams', label: 'Streams' },
            { value: 'celebrities', label: 'Celebrities' },
            { value: 'looks', label: 'Looks' },
            { value: 'products', label: 'Products' },
            { value: 'sellers', label: 'Sellers' },
            { value: 'merchants', label: 'Merchants' },
            { value: 'affiliates', label: 'Affiliate Providers' },
            { value: 'health', label: 'Health Checks' },
            { value: 'users', label: 'Users & Roles' },
            { value: 'audit', label: 'Audit Logs' },
            { value: 'settings', label: 'Settings' },
          ]} />

        <TweakSection label="Brand color" />
        <TweakColor label="Primary accent" value={t.accent}
          options={['#C8541C', '#7A1F1F', '#0D5E48', '#2A5582', '#6B3A8A', '#1A140E']}
          onChange={(v) => setTweak('accent', v)} />
        <TweakColor label="Secondary" value={t.accent2}
          options={['#7A1F1F', '#2A1810', '#3D2818', '#1F2A18']}
          onChange={(v) => setTweak('accent2', v)} />
        <TweakColor label="Background" value={t.background}
          options={['#FBF8F2', '#FFFFFF', '#F4EFE3']}
          onChange={(v) => setTweak('background', v)} />
      </TweaksPanel>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
