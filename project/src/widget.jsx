// Lukstream — Consumer widget variants
// The actual embeddable widget shown on publisher sites.
// Editorial-fashion-magazine personality.

const WIDGET_DISCLOSURE = "This section contains affiliate links. We may earn a commission when you buy through these links.";

function WidgetGrid({ title = "Celebrity Style Picks", subtitle = "Shop ethnicwear, jewelry, and accessories inspired by your favorite South Indian stars.", theme = 'light', limit = 8 }) {
  const looks = LUK.looks.filter(l => l.status === 'Published').slice(0, limit);
  return (
    <div className={`lkw lkw--${theme} lkw--grid`}>
      <WidgetHeader title={title} subtitle={subtitle} filters={['All', 'Onam 2026', 'Wedding', 'Jewelry', "Men's"]} />
      <div className="lkw-grid-cards">
        {looks.map((l) => <WidgetLookCard key={l.id} look={l} />)}
      </div>
      <WidgetFooter />
    </div>
  );
}

function WidgetCarousel({ title = "Onam Fashion Picks 2026", theme = 'light' }) {
  const looks = LUK.looks.filter(l => l.status === 'Published').slice(0, 9);
  return (
    <div className={`lkw lkw--${theme} lkw--carousel`}>
      <div className="lkw-carousel-head">
        <div>
          <div className="lkw-eyebrow">Curated by lukstream</div>
          <h3 className="lkw-h">{title}</h3>
        </div>
        <div className="lkw-carousel-controls">
          <button className="lkw-carousel-btn"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="m15 6-6 6 6 6"/></svg></button>
          <button className="lkw-carousel-btn"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="m9 6 6 6-6 6"/></svg></button>
        </div>
      </div>
      <div className="lkw-carousel-track">
        {looks.map((l) => <WidgetLookCard key={l.id} look={l} size="sm" />)}
      </div>
      <WidgetFooter />
    </div>
  );
}

function WidgetSidebar({ title = "Get the look", theme = 'light' }) {
  const looks = LUK.looks.filter(l => l.status === 'Published').slice(0, 5);
  return (
    <div className={`lkw lkw--${theme} lkw--sidebar`}>
      <div className="lkw-sb-head">
        <div className="lkw-eyebrow">Shop</div>
        <h3 className="lkw-h" style={{ fontSize: 18 }}>{title}</h3>
      </div>
      <div className="lkw-sb-list">
        {looks.map((l) => (
          <div key={l.id} className="lkw-sb-row">
            <div className="lkw-sb-img" style={{ background: `linear-gradient(135deg, ${l.tone}, ${shade(l.tone, -25)})` }}>
              <svg viewBox="0 0 60 80" preserveAspectRatio="xMidYMax meet">
                <circle cx="30" cy="20" r="9" fill="rgba(0,0,0,0.2)" />
                <path d="M12 50c2-10 9-14 18-14s16 4 18 14l3 36H9z" fill="rgba(0,0,0,0.22)" />
              </svg>
            </div>
            <div className="lkw-sb-text">
              <div className="lkw-sb-celeb">{l.celebrity}</div>
              <div className="lkw-sb-title">{l.title}</div>
              <div className="lkw-sb-meta">{l.products} products · from ₹399</div>
            </div>
          </div>
        ))}
      </div>
      <WidgetFooter compact />
    </div>
  );
}

function WidgetShoppingWall({ theme = 'light' }) {
  const looks = LUK.looks.filter(l => l.status === 'Published');
  return (
    <div className={`lkw lkw--${theme} lkw--wall`}>
      <div className="lkw-wall-hero">
        <div className="lkw-eyebrow">Onam 2026 · Curated by lukstream</div>
        <h2 className="lkw-wall-h">Celebrity-inspired ethnicwear, shoes, and jewelry from your favorite Malayalam stars.</h2>
        <div className="lkw-wall-filters">
          <button className="lkw-pill is-active">All looks</button>
          <button className="lkw-pill">Salwar &amp; Kurti</button>
          <button className="lkw-pill">Sarees</button>
          <button className="lkw-pill">Jewelry</button>
          <button className="lkw-pill">Men's style</button>
          <button className="lkw-pill">Under ₹1,000</button>
          <button className="lkw-pill">Premium boutique</button>
        </div>
      </div>
      <div className="lkw-wall-grid">
        {looks.slice(0, 1).map(l => <WidgetLookCard key={l.id} look={l} size="xl" featured />)}
        {looks.slice(1, 7).map(l => <WidgetLookCard key={l.id} look={l} />)}
      </div>
      <WidgetFooter />
    </div>
  );
}

function WidgetHeader({ title, subtitle, filters }) {
  return (
    <div className="lkw-head">
      <div>
        <div className="lkw-eyebrow">Curated by lukstream</div>
        <h3 className="lkw-h">{title}</h3>
        {subtitle && <p className="lkw-sub">{subtitle}</p>}
      </div>
      {filters && (
        <div className="lkw-pills">
          {filters.map((f, i) => (
            <button key={f} className={`lkw-pill ${i === 0 ? 'is-active' : ''}`}>{f}</button>
          ))}
        </div>
      )}
    </div>
  );
}

function WidgetFooter({ compact }) {
  return (
    <div className={`lkw-foot ${compact ? 'is-compact' : ''}`}>
      <div className="lkw-disclosure">{WIDGET_DISCLOSURE}</div>
      <div className="lkw-credit">
        <span>powered by</span>
        <span className="lkw-credit-brand">lukstream</span>
      </div>
    </div>
  );
}

function WidgetLookCard({ look, size = 'md', featured }) {
  const productCount = look.products;
  return (
    <article className={`lkw-card lkw-card--${size} ${featured ? 'is-featured' : ''}`}>
      <div className="lkw-card-img" style={{ background: `linear-gradient(135deg, ${look.tone}, ${shade(look.tone, -30)})` }}>
        <svg viewBox="0 0 100 140" className="lkw-card-fig" preserveAspectRatio="xMidYMax meet">
          <circle cx="50" cy="30" r="13" fill="rgba(0,0,0,0.16)" />
          <path d="M22 80 c4 -16 14 -22 28 -22 s24 6 28 22 l4 60 H18 z" fill="rgba(0,0,0,0.20)" />
        </svg>
        <div className="lkw-card-claim">
          <svg width="9" height="9" viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="12" r="6"/></svg>
          {look.claim}
        </div>
        {featured && <div className="lkw-card-featured-badge">Featured · Onam Edit</div>}
      </div>
      <div className="lkw-card-body">
        <div className="lkw-card-celeb">{look.celebrity}</div>
        <h4 className="lkw-card-title">{look.title}</h4>
        <div className="lkw-card-thumbs">
          {Array.from({ length: Math.min(productCount, 4) }).map((_, i) => (
            <div key={i} className="lkw-card-thumb" style={{ background: shade(look.tone, -10 + i * 8) }} />
          ))}
          {productCount > 4 && <div className="lkw-card-thumb-more">+{productCount - 4}</div>}
        </div>
        <div className="lkw-card-foot">
          <div className="lkw-card-price">from ₹{[399, 849, 1299, 1499, 2499, 2899, 3299][look.id.charCodeAt(3) % 7]}</div>
          <button className="lkw-card-cta">
            Shop the look
            <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="m9 6 6 6-6 6"/></svg>
          </button>
        </div>
      </div>
    </article>
  );
}

// ---------------- Widget state previews ----------------

function WidgetState({ kind }) {
  if (kind === 'loading') {
    return (
      <div className="lkw lkw--light lkw--grid">
        <WidgetHeader title="Celebrity Style Picks" subtitle="Loading curated looks…" />
        <div className="lkw-grid-cards">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="lkw-card lkw-card--md">
              <div className="lkw-card-img lkw-skel" />
              <div className="lkw-card-body">
                <div className="lkw-skel" style={{ height: 10, width: '40%', marginBottom: 8, borderRadius: 4 }} />
                <div className="lkw-skel" style={{ height: 14, width: '95%', marginBottom: 6, borderRadius: 4 }} />
                <div className="lkw-skel" style={{ height: 14, width: '70%', borderRadius: 4 }} />
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }
  if (kind === 'empty') {
    return (
      <div className="lkw lkw--light lkw--grid">
        <div className="lkw-empty">
          <svg width="44" height="44" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" style={{ color: 'var(--text-faint)' }}><path d="M4 9V5a1 1 0 0 1 1-1h14a1 1 0 0 1 1 1v4M4 9c0 7 4 11 8 11s8-4 8-11M4 9h16"/></svg>
          <div className="lkw-empty-title">No looks available right now</div>
          <div className="lkw-empty-body">We're curating fresh celebrity inspiration. Check back soon.</div>
        </div>
      </div>
    );
  }
  if (kind === 'error') {
    return (
      <div className="lkw lkw--light lkw--grid">
        <div className="lkw-empty">
          <svg width="44" height="44" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" style={{ color: '#B91C3C' }}><circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16.5h.01"/></svg>
          <div className="lkw-empty-title">Couldn't load the feed</div>
          <div className="lkw-empty-body">Network error. The widget will retry automatically.</div>
        </div>
      </div>
    );
  }
  return null;
}

function WidgetMobile() {
  // a phone-shaped mock showing the widget on mobile
  const looks = LUK.looks.filter(l => l.status === 'Published').slice(0, 3);
  return (
    <div className="lkw-mobile">
      <div className="lkw-mobile-notch" />
      <div className="lkw-mobile-screen">
        <div className="lkw-mobile-pubchrome">
          <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>maluvibe.in</div>
          <div style={{ fontFamily: 'var(--font-display)', fontSize: 16 }}>Onam 2026 style guide</div>
        </div>
        <div className="lkw lkw--light lkw--mobile">
          <div className="lkw-head">
            <div>
              <div className="lkw-eyebrow" style={{ fontSize: 9 }}>Curated by lukstream</div>
              <h3 className="lkw-h" style={{ fontSize: 17 }}>Celebrity Style Picks</h3>
            </div>
          </div>
          <div className="lkw-mobile-stack">
            {looks.map((l) => (
              <div key={l.id} className="lkw-mobile-row">
                <div className="lkw-mobile-row-img" style={{ background: `linear-gradient(135deg, ${l.tone}, ${shade(l.tone, -25)})` }}>
                  <svg viewBox="0 0 60 80" preserveAspectRatio="xMidYMax meet">
                    <circle cx="30" cy="22" r="9" fill="rgba(0,0,0,0.2)" />
                    <path d="M12 50c2-10 9-14 18-14s16 4 18 14l3 36H9z" fill="rgba(0,0,0,0.22)" />
                  </svg>
                </div>
                <div className="lkw-mobile-row-text">
                  <div className="lkw-mobile-row-celeb">{l.celebrity}</div>
                  <div className="lkw-mobile-row-title">{l.title}</div>
                  <button className="lkw-mobile-cta">Shop the look →</button>
                </div>
              </div>
            ))}
          </div>
          <div className="lkw-foot is-compact" style={{ fontSize: 9 }}>
            <div className="lkw-disclosure" style={{ fontSize: 9 }}>{WIDGET_DISCLOSURE}</div>
          </div>
        </div>
      </div>
    </div>
  );
}

Object.assign(window, {
  WidgetGrid, WidgetCarousel, WidgetSidebar, WidgetShoppingWall, WidgetState, WidgetMobile, WidgetLookCard, WIDGET_DISCLOSURE
});
