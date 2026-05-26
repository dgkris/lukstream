// Lukstream — Anonymous visitor demo
// Simulates a real publisher site (Onaad — Malayali Diaspora Daily)
// with the Lukstream widget embedded in context.

const { useState: useStateD, useEffect: useEffectD, useRef: useRefD } = React;

// ----------------- Publisher site (Onaad) -----------------

function OnaadSite() {
  const [openLook, setOpenLook] = useStateD(null);
  const [redirect, setRedirect] = useStateD(null);

  const handleLookClick = (look) => setOpenLook(look);
  const handleBuy = (product) => setRedirect(product);

  return (
    <div className="oa">
      <OnaadTopBar />
      <OnaadMasthead />
      <OnaadNav />

      <main className="oa-main">
        <article className="oa-article">
          <OnaadArticleHero />
          <OnaadArticleBody onLookClick={handleLookClick} />
        </article>

        <aside className="oa-aside">
          <OnaadAside onLookClick={handleLookClick} />
        </aside>
      </main>

      <OnaadRelated onLookClick={handleLookClick} />
      <OnaadFooter />

      {openLook && <LookDetailModal look={openLook} onClose={() => setOpenLook(null)} onBuy={handleBuy} />}
      {redirect && <RedirectInterstitial product={redirect} onClose={() => setRedirect(null)} />}

      <DemoOverlayToggles />
    </div>
  );
}

// ----------------- Layout pieces -----------------

function OnaadTopBar() {
  return (
    <div className="oa-topbar">
      <div className="oa-topbar-inner">
        <span>Tuesday · 26 May 2026</span>
        <span className="oa-topbar-sep">·</span>
        <span>Kochi 28°C, partly cloudy</span>
        <div style={{ marginLeft: 'auto', display: 'flex', gap: 14, alignItems: 'center' }}>
          <a className="oa-topbar-link">Newsletter</a>
          <a className="oa-topbar-link">Subscribe ₹49/mo</a>
          <a className="oa-topbar-link">Sign in</a>
        </div>
      </div>
    </div>
  );
}

function OnaadMasthead() {
  return (
    <div className="oa-masthead">
      <div className="oa-masthead-inner">
        <div style={{ width: 120, fontSize: 11, color: '#888', letterSpacing: '0.08em', textTransform: 'uppercase' }}>EST. 2018 · IN ENGLISH &amp; മലയാളം</div>
        <div className="oa-logo">
          <span className="oa-logo-mark">ഒ</span>
          <span className="oa-logo-word">Onaad</span>
        </div>
        <div style={{ width: 120, display: 'flex', justifyContent: 'flex-end', gap: 8 }}>
          <button className="oa-icon-btn"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="7"/><path d="m20 20-3-3"/></svg></button>
          <button className="oa-icon-btn"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 6h18M3 12h18M3 18h18"/></svg></button>
        </div>
      </div>
    </div>
  );
}

function OnaadNav() {
  const items = ['News', 'Diaspora', 'Culture', 'Cinema', 'Fashion', 'Food', 'Travel', 'Opinion', 'Weddings', 'Onam 2026'];
  return (
    <nav className="oa-nav">
      <div className="oa-nav-inner">
        {items.map((i, idx) => (
          <a key={i} className={`oa-nav-item ${i === 'Fashion' ? 'is-active' : ''} ${i === 'Onam 2026' ? 'is-feature' : ''}`}>
            {i}
            {i === 'Onam 2026' && <span className="oa-nav-dot" />}
          </a>
        ))}
      </div>
    </nav>
  );
}

function OnaadArticleHero() {
  return (
    <header className="oa-art-hero">
      <div className="oa-art-section">
        <a className="oa-art-section-link">Fashion → Onam 2026 →</a>
      </div>
      <h1 className="oa-art-h1">
        The Malayalam-actress Onam edit: nine looks our editors are loving, and where to shop similar
      </h1>
      <p className="oa-art-deck">
        From Sai Pallavi's understated pastel salwar to Aishwarya Lekshmi's pristine off-white kanchipuram, here's the South-Indian celebrity wardrobe for Thiruvonam — with shoppable picks from boutiques in Kochi, Bengaluru, and the diaspora.
      </p>
      <div className="oa-art-meta">
        <div className="oa-byline">
          <div className="oa-byline-avatar">RP</div>
          <div>
            <div className="oa-byline-name">By <strong>Rohit Pillai</strong> &amp; <strong>Lakshmi Nair</strong></div>
            <div className="oa-byline-meta">Fashion Desk · 9 min read · Updated 26 May 2026</div>
          </div>
        </div>
        <div className="oa-art-actions">
          <button className="oa-art-action">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z"/></svg>
            Save
          </button>
          <button className="oa-art-action">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.6 13.5 6.8 4M15.4 6.5l-6.8 4"/></svg>
            Share
          </button>
          <button className="oa-art-action">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 12c0 4.97-4.03 9-9 9-1.5 0-2.92-.37-4.17-1L3 21l1-4.83A8.96 8.96 0 0 1 3 12c0-4.97 4.03-9 9-9s9 4.03 9 9z"/></svg>
            142
          </button>
        </div>
      </div>
      <div className="oa-art-hero-img">
        <svg viewBox="0 0 1200 480" preserveAspectRatio="xMidYMid slice">
          <defs>
            <linearGradient id="oa-hero-grad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#E8C5A8"/>
              <stop offset="0.5" stopColor="#D4A84A"/>
              <stop offset="1" stopColor="#7A1F1F"/>
            </linearGradient>
            <pattern id="oa-pat" width="40" height="40" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
              <circle cx="20" cy="20" r="0.8" fill="rgba(255,255,255,0.3)"/>
            </pattern>
          </defs>
          <rect width="1200" height="480" fill="url(#oa-hero-grad)"/>
          <rect width="1200" height="480" fill="url(#oa-pat)"/>
          {/* abstract figure silhouettes */}
          <g opacity="0.42" fill="#1A140E">
            <circle cx="300" cy="180" r="38"/>
            <path d="M220 320c8-44 36-66 80-66s72 22 80 66l8 160H212z"/>
            <circle cx="620" cy="160" r="42"/>
            <path d="M530 310c10-50 40-72 90-72s80 22 90 72l10 170H520z"/>
            <circle cx="940" cy="190" r="36"/>
            <path d="M870 340c8-42 34-64 70-64s62 22 70 64l8 140H862z"/>
          </g>
        </svg>
        <div className="oa-art-caption">PHOTO ILLUSTRATION · Onaad / inspired by recent appearances · Looks shown are similar styles available to shop.</div>
      </div>
    </header>
  );
}

function OnaadArticleBody({ onLookClick }) {
  return (
    <div className="oa-art-body">
      <p className="oa-art-lead">
        <span className="oa-dropcap">T</span>he Onam season returns this year against a backdrop of one of the busiest Malayalam-cinema release calendars in recent memory — and with it, a torrent of red-carpet looks, music-album launches, and press-tour photoshoots that double, however accidentally, as the festival's most-watched style preview.
      </p>
      <p>
        At Onaad's Fashion Desk, we've spent the past three weeks tracking what our favorite actresses have actually worn — to pooja, to family weddings, to press meets — and translating each look into something you can realistically buy. Below: nine looks, broken down piece by piece, with similar items from boutiques across Kerala and online retailers our editors trust.
      </p>
      <p>
        Three rules of engagement first. <em>One:</em> none of these are endorsements; they're styled approximations. <em>Two:</em> we err on the side of regional and independent stores when the quality holds up, but where Amazon or Myntra is the most practical option, we say so. <em>Three:</em> prices listed are accurate as of publish time and can shift; assume ±10%.
      </p>

      {/* ============= EMBEDDED WIDGET — wall ============= */}
      <EmbeddedWidget kind="wall" onLookClick={onLookClick} />

      <h2 className="oa-art-h2">The Sai Pallavi school: pastels, restraint, ankle-grazing dupattas</h2>
      <p>
        If a single style philosophy has come to define Malayalam-female ethnicwear over the past eighteen months, it's the one Sai Pallavi has been quietly perfecting since Premalu's promotional tour: tonal pastels, light-as-air cottons, dupattas pooling at the ankle rather than draped at the shoulder, and almost no jewelry — at most a single oxidized jhumka, occasionally a thin gold chain.
      </p>
      <p>
        At a recent press event in Kochi, Sai wore a buttermilk-pink cotton salwar with thread-embroidered borders that we've matched almost exactly with a piece from Angadi Boutique in Ernakulam (₹2,899). The dupatta — a critical detail — is a plain mul-mul in a half-shade lighter; finding mul-mul in the right weight is genuinely hard outside Kerala, but the Mulberry Silks Kochi cotton-mul comes close.
      </p>

      <blockquote className="oa-quote">
        "Don't try to recreate it. The whole point is that it doesn't look styled — it looks like she just put it on. So skip the matching shoes and skip the lipstick."
        <cite>— Sukanya Iyer, costume designer, in conversation with Onaad</cite>
      </blockquote>

      <p>
        Aishwarya Lekshmi's white kanchipuram for the Onam 2026 commercial — released last week — sits at the other end of the spectrum: more is more, but the more is monochrome. The saree itself is off-white with a four-inch gold zari border; she wore it with a matching blouse, a single strand of pearls, and gold jhumkas that read as restrained next to the saree's heaviness.
      </p>

      {/* ============= EMBEDDED WIDGET — carousel ============= */}
      <EmbeddedWidget kind="carousel" onLookClick={onLookClick} />

      <h2 className="oa-art-h2">For the wedding-guest crowd: how to dress for someone else's day</h2>
      <p>
        Wedding-guest dressing in Malayali weddings has its own etiquette — which roughly translates to "look beautiful, not bridal." Kalyani Priyadarshan's mustard silk saree at the Bro Daddy success party, which she paired with a maroon velvet blouse and antique-finish temple jewelry, is a near-perfect template. Mustard reads warm and festive without competing with bridal reds; the velvet blouse adds enough structure that you don't need a heavy saree.
      </p>
      <p>
        Two styling notes: the Kalyani look depends on the contrast — a self-coloured blouse undoes the whole thing. And keep the jewellery temple-style, not Polki or diamond. The whole effect is "I respect the occasion" rather than "I'm here to compete with the bride."
      </p>

      <h2 className="oa-art-h2">Men: it's still Dulquer, but the rules have changed</h2>
      <p>
        Dulquer's King of Kotha press-tour wardrobe — predominantly beige, navy, and linen — set the template that almost every male Malayalam actor has been working from since. The shift, compared to two years ago, is in fabric: linen has displaced cotton-poplin as the off-duty fabric of choice, and Dulquer's oversized beige linen shirt from a recent Hyderabad appearance is the single most-searched menswear item on our site this month.
      </p>
      <p>
        Tovino's casual style is more streetwear-leaning — denim, hoodies, slip-ons — and reads younger, but it's harder to translate to actual Onam appearances without looking underdressed. Save the hoodie for the day-after-Onam coffee meet. For the festival itself, lean Fahadh: dark-blue linen kurta, no jewelry, a single statement watch.
      </p>

      <div className="oa-pull">
        <div className="oa-pull-num">9</div>
        <div className="oa-pull-text">looks broken down · <strong>52 products</strong> across Kerala boutiques, Amazon India, and Myntra</div>
      </div>

      <h2 className="oa-art-h2">Where to buy, ranked by reliability</h2>
      <p>
        Below is our quick guide to where each category of product is most reliably available, based on three months of editor purchasing on behalf of family and friends. For ethnicwear over ₹3,000, regional boutiques almost always edge out marketplace listings on quality; for jewelry under ₹1,000 and Amazon-budget finds, the marketplace platforms are unbeatable on selection and shipping reliability.
      </p>

      <ul className="oa-list">
        <li><strong>Sarees (premium):</strong> Mulberry Silks Kochi, Pothys, RmKV — go in person if you can</li>
        <li><strong>Sarees (mid-range):</strong> Angadi Boutique direct, Myntra (curated)</li>
        <li><strong>Salwars &amp; kurtis:</strong> Angadi, Kalyan Threads, Myntra</li>
        <li><strong>Jewelry (temple, oxidized):</strong> Jhumka House, Amazon India (specific stores)</li>
        <li><strong>Men's linen:</strong> Cottonworld, Linen Club, Myntra (House Brands)</li>
        <li><strong>Footwear (handmade):</strong> Kozhikode artisans direct, Elite Boutique Bangalore</li>
      </ul>

      <p className="oa-art-disclosure-block">
        Onaad readers, a note on links: the "Shop similar" cards in this article use affiliate links from our partner Lukstream. Buying through these helps fund the Fashion Desk and costs you nothing extra. Editorial choices are independent. <a>Read our affiliate policy →</a>
      </p>
    </div>
  );
}

// ----------------- Embedded widget block -----------------

function EmbeddedWidget({ kind, onLookClick }) {
  return (
    <div className="oa-widget-wrap">
      <div className="oa-widget-flag">
        <svg width="10" height="10" viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="12" r="6"/></svg>
        Shop the looks · curated by Onaad with Lukstream
      </div>
      <ClickableWidgetWrap onLookClick={onLookClick}>
        {kind === 'wall' && <WidgetShoppingWall />}
        {kind === 'carousel' && <WidgetCarousel />}
      </ClickableWidgetWrap>
    </div>
  );
}

function ClickableWidgetWrap({ children, onLookClick }) {
  // Delegate clicks on .lkw-card to the look handler.
  const ref = useRefD(null);
  useEffectD(() => {
    const el = ref.current;
    if (!el) return;
    const handler = (e) => {
      const card = e.target.closest('.lkw-card');
      if (!card) return;
      const idx = [...el.querySelectorAll('.lkw-card')].indexOf(card);
      if (idx < 0) return;
      const looks = LUK.looks.filter(l => l.status === 'Published');
      const look = looks[idx];
      if (look) {
        e.preventDefault();
        e.stopPropagation();
        onLookClick(look);
      }
    };
    el.addEventListener('click', handler);
    return () => el.removeEventListener('click', handler);
  }, [onLookClick]);
  return <div ref={ref}>{children}</div>;
}

// ----------------- Sidebar -----------------

function OnaadAside({ onLookClick }) {
  return (
    <>
      {/* Mini editor pick */}
      <div className="oa-aside-section">
        <div className="oa-aside-h">Editor's pick</div>
        <div className="oa-aside-card">
          <div className="oa-aside-card-img" style={{ background: 'linear-gradient(135deg, #C9A14A, #7A1F1F)' }} />
          <div className="oa-aside-card-cat">Cinema</div>
          <div className="oa-aside-card-title">Why Mammootty's Kannappa cameo is the talk of every Onam coffee meet</div>
          <div className="oa-aside-card-meta">By Joseph Kuriakose · 4 hr ago</div>
        </div>
      </div>

      {/* Most read */}
      <div className="oa-aside-section">
        <div className="oa-aside-h">Most read this week</div>
        <ol className="oa-most-read">
          <li><span className="oa-most-read-n">1</span><div><div className="oa-most-read-cat">Politics</div><div className="oa-most-read-t">The quiet realignment in Kerala's panchayat polls — and what it tells us about 2026</div></div></li>
          <li><span className="oa-most-read-n">2</span><div><div className="oa-most-read-cat">Diaspora</div><div className="oa-most-read-t">Why so many Malayali nurses in NHS are choosing Toronto over London this year</div></div></li>
          <li><span className="oa-most-read-n">3</span><div><div className="oa-most-read-cat">Fashion</div><div className="oa-most-read-t">The Malayalam-actress Onam edit: nine looks our editors are loving</div></div></li>
          <li><span className="oa-most-read-n">4</span><div><div className="oa-most-read-cat">Food</div><div className="oa-most-read-t">A sadhya for ten, for under ₹1,400 — line-by-line</div></div></li>
          <li><span className="oa-most-read-n">5</span><div><div className="oa-most-read-cat">Cinema</div><div className="oa-most-read-t">The Premalu effect: tracking the box-office afterburn</div></div></li>
        </ol>
      </div>

      {/* SIDEBAR WIDGET */}
      <div className="oa-aside-section">
        <ClickableWidgetWrap onLookClick={onLookClick}>
          <WidgetSidebar />
        </ClickableWidgetWrap>
      </div>

      {/* Newsletter signup */}
      <div className="oa-aside-section oa-nl">
        <div className="oa-nl-eyebrow">Newsletter</div>
        <div className="oa-nl-h">Saturday Onam Briefing</div>
        <div className="oa-nl-body">A weekly Malayali-diaspora roundup. Cinema, fashion, politics, food — 14,000+ subscribers.</div>
        <div className="oa-nl-form">
          <input placeholder="you@email.com" />
          <button>Subscribe</button>
        </div>
        <div className="oa-nl-fine">Free forever. Unsubscribe anytime.</div>
      </div>
    </>
  );
}

// ----------------- Look detail modal -----------------

function LookDetailModal({ look, onClose, onBuy }) {
  useEffectD(() => {
    const onKey = (e) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [onClose]);

  // Pull a relevant slice of products for this look (deterministic-ish)
  const allProducts = LUK.products;
  const products = allProducts.slice(0, Math.max(3, look.products)).slice(0, look.products);

  return (
    <div className="oa-modal-mask" onClick={onClose}>
      <div className="oa-modal" onClick={(e) => e.stopPropagation()}>
        <button className="oa-modal-close" onClick={onClose} aria-label="Close">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 6 6 18M6 6l12 12"/></svg>
        </button>

        <div className="oa-modal-layout">
          {/* Big editorial side */}
          <div className="oa-modal-hero" style={{ background: `linear-gradient(135deg, ${look.tone}, ${shade(look.tone, -35)})` }}>
            <svg viewBox="0 0 100 140" className="oa-modal-fig" preserveAspectRatio="xMidYMax meet">
              <circle cx="50" cy="32" r="14" fill="rgba(0,0,0,0.18)"/>
              <path d="M22 80 c4 -16 14 -22 28 -22 s24 6 28 22 l4 60 H18 z" fill="rgba(0,0,0,0.20)"/>
            </svg>
            <div className="oa-modal-hero-overlay">
              <div className="oa-modal-claim">
                <span className="oa-dot" />
                {look.claim} · {look.category}
              </div>
              <div className="oa-modal-celeb">{look.celebrity}</div>
              <h2 className="oa-modal-h">{look.title}</h2>
              <div className="oa-modal-streams">
                {look.streams.map(s => <span key={s} className="oa-modal-stream">{s}</span>)}
              </div>
            </div>
          </div>

          {/* Shoppable products */}
          <div className="oa-modal-body">
            <div className="oa-modal-section-h">
              <div>
                <div className="oa-modal-eyebrow">Shop the look</div>
                <div className="oa-modal-section-title">{look.products} pieces · from ₹399</div>
              </div>
              <div style={{ display: 'flex', gap: 4 }}>
                <button className="oa-modal-share">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z"/></svg>
                  Save
                </button>
                <button className="oa-modal-share">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.6 13.5 6.8 4M15.4 6.5l-6.8 4"/></svg>
                  Share
                </button>
              </div>
            </div>

            <div className="oa-modal-products">
              {products.map((p) => (
                <div key={p.id} className="oa-product-row">
                  <ProductImage tone={p.tone} kind={p.img} size={84} />
                  <div className="oa-product-info">
                    <div className="oa-product-merchant">{p.merchant}</div>
                    <div className="oa-product-title">{p.title}</div>
                    <div className="oa-product-meta">
                      <span className="oa-product-price">{fmt.inr(p.price)}</span>
                      <span className="oa-product-avail">{p.avail}</span>
                      <span className="oa-product-rating">★ 4.{(p.id.charCodeAt(3) % 6) + 2} ({(parseInt(p.id.replace(/\D/g, '')) || 1) * 13} reviews)</span>
                    </div>
                  </div>
                  <button className="oa-product-cta" onClick={() => onBuy(p)}>
                    <span>Buy on {merchantShort(p.merchant)}</span>
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
                  </button>
                </div>
              ))}
            </div>

            <div className="oa-modal-foot">
              <div className="oa-modal-disclosure">
                <strong>Affiliate disclosure:</strong> Links above use affiliate codes through Lukstream. Onaad earns a small commission when you buy through them, at no extra cost to you. {look.claim === 'Inspired by' && <em>This look is inspired by — not endorsed by — the celebrity shown.</em>}
              </div>
              <div className="oa-modal-credit">
                <span style={{ opacity: 0.6 }}>powered by</span>
                <span className="oa-modal-credit-brand">lukstream</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function merchantShort(name) {
  if (!name) return 'site';
  if (name.includes('Amazon')) return 'Amazon';
  if (name.includes('Myntra')) return 'Myntra';
  if (name.includes('Flipkart')) return 'Flipkart';
  if (name.includes('Ajio')) return 'Ajio';
  if (name.includes('Direct') || name.includes('Boutique')) return 'boutique';
  return name.split(' ')[0];
}

// ----------------- Outbound redirect interstitial -----------------

function RedirectInterstitial({ product, onClose }) {
  const [t, setT] = useStateD(3);
  useEffectD(() => {
    if (t === 0) return;
    const id = setTimeout(() => setT(t - 1), 1000);
    return () => clearTimeout(id);
  }, [t]);

  return (
    <div className="oa-redir-mask">
      <div className="oa-redir">
        <div className="oa-redir-brand">
          <span className="oa-redir-brand-mark">L</span>
          <span>lukstream</span>
        </div>

        <div className="oa-redir-h">Taking you to {merchantShort(product.merchant)}…</div>
        <div className="oa-redir-sub">We're recording your click so Onaad gets credit for the referral. This takes about 3 seconds.</div>

        <div className="oa-redir-product">
          <ProductImage tone={product.tone} kind={product.img} size={64} />
          <div>
            <div style={{ fontSize: 11, color: '#888', textTransform: 'uppercase', letterSpacing: '0.08em', fontWeight: 600 }}>{product.merchant}</div>
            <div style={{ fontWeight: 600, fontSize: 14, marginTop: 2 }}>{product.title}</div>
            <div style={{ fontSize: 13, color: '#1A140E', marginTop: 4 }}>{fmt.inr(product.price)}</div>
          </div>
        </div>

        <div className="oa-redir-progress">
          <div className="oa-redir-progress-bar" style={{ width: `${((3 - t) / 3) * 100}%` }} />
        </div>

        <div className="oa-redir-events">
          <RedirEvent done label="Click event sent" />
          <RedirEvent done label="Tracking code attached" code="lk_kts_18420" />
          <RedirEvent done={t < 3} label="Affiliate tag verified" />
          <RedirEvent done={t < 1} label="Redirecting…" />
        </div>

        <div className="oa-redir-foot">
          <a className="oa-redir-link" onClick={onClose}>Cancel and return to Onaad</a>
          <span style={{ color: '#aaa', fontSize: 11 }}>Continuing in {t}s</span>
        </div>

        <div className="oa-redir-disclosure">
          Onaad uses Lukstream for affiliate-link tracking. <code>rel="nofollow sponsored noopener noreferrer"</code> on every outbound link. No personally identifiable information is shared.
        </div>
      </div>
    </div>
  );
}

function RedirEvent({ done, label, code }) {
  return (
    <div className={`oa-redir-event ${done ? 'is-done' : ''}`}>
      <span className="oa-redir-event-dot">
        {done ? (
          <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><path d="M5 12l5 5L20 6"/></svg>
        ) : (
          <span className="oa-redir-spinner" />
        )}
      </span>
      <span>{label}</span>
      {code && <code style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 10.5, color: '#888', marginLeft: 'auto' }}>{code}</code>}
    </div>
  );
}

// ----------------- Related / footer -----------------

function OnaadRelated({ onLookClick }) {
  return (
    <section className="oa-related">
      <div className="oa-related-inner">
        <div className="oa-related-h">
          <div>
            <div className="oa-related-eyebrow">More from Fashion</div>
            <h3>Stories you'll love</h3>
          </div>
          <a className="oa-related-all">All Fashion stories →</a>
        </div>
        <div className="oa-related-grid">
          <RelatedCard tag="Cinema" title="Nazriya's quiet style era: how the new film changed everything" tone="#C9A14A" minutes={6} />
          <RelatedCard tag="Weddings" title="The Kerala wedding-guest playbook: 14 looks for under ₹5,000" tone="#7A1F1F" minutes={8} />
          <RelatedCard tag="Diaspora" title="Where to source authentic kasavu in Toronto and Houston" tone="#3D6B5A" minutes={5} />
          <RelatedCard tag="Fashion" title="Men's Onam 2026: linen, jhotis, and the slow death of the polo" tone="#5A3A1F" minutes={7} />
        </div>
      </div>
    </section>
  );
}

function RelatedCard({ tag, title, tone, minutes }) {
  return (
    <a className="oa-rel-card">
      <div className="oa-rel-img" style={{ background: `linear-gradient(135deg, ${tone}, ${shade(tone, -30)})` }}>
        <svg viewBox="0 0 100 100" preserveAspectRatio="xMidYMid slice">
          <circle cx="50" cy="38" r="14" fill="rgba(0,0,0,0.18)"/>
          <path d="M22 84 c4 -16 14 -22 28 -22 s24 6 28 22 l4 40 H18 z" fill="rgba(0,0,0,0.20)"/>
        </svg>
      </div>
      <div className="oa-rel-text">
        <div className="oa-rel-tag">{tag}</div>
        <div className="oa-rel-title">{title}</div>
        <div className="oa-rel-meta">{minutes} min read</div>
      </div>
    </a>
  );
}

function OnaadFooter() {
  return (
    <footer className="oa-footer">
      <div className="oa-footer-inner">
        <div className="oa-footer-brand">
          <div className="oa-logo" style={{ marginBottom: 12 }}>
            <span className="oa-logo-mark" style={{ background: '#F2E8D8', color: '#1A140E' }}>ഒ</span>
            <span className="oa-logo-word" style={{ color: '#F2E8D8' }}>Onaad</span>
          </div>
          <div className="oa-footer-tag">The Malayali diaspora daily.<br/>In English &amp; മലയാളം. Since 2018.</div>
        </div>
        <div className="oa-footer-cols">
          {[
            { h: 'Sections', items: ['News', 'Diaspora', 'Culture', 'Cinema', 'Fashion', 'Food', 'Opinion'] },
            { h: 'Company', items: ['About', 'Editorial standards', 'Diversity report', 'Careers', 'Contact'] },
            { h: 'Legal', items: ['Privacy', 'Terms', 'Affiliate disclosure', 'Cookie preferences', 'Accessibility'] },
            { h: 'Follow', items: ['Newsletter', 'Instagram', 'YouTube', 'WhatsApp channel', 'RSS'] },
          ].map(col => (
            <div key={col.h}>
              <div className="oa-footer-col-h">{col.h}</div>
              {col.items.map(i => <a key={i} className="oa-footer-link">{i}</a>)}
            </div>
          ))}
        </div>
      </div>
      <div className="oa-footer-bottom">
        <div className="oa-footer-bottom-inner">
          <span>© 2026 Onaad Media Pvt. Ltd.</span>
          <span>·</span>
          <span>Affiliate revenue powered by <strong>lukstream</strong></span>
          <span style={{ marginLeft: 'auto' }}>Made in Kochi · Hosted in ap-south-1</span>
        </div>
      </div>
    </footer>
  );
}

// ----------------- Tracking overlay (demo mode) -----------------

function DemoOverlayToggles() {
  const [showEvents, setShowEvents] = useStateD(false);
  return (
    <>
      <div className="oa-demo-bar">
        <div className="oa-demo-bar-l">
          <span className="oa-demo-mark">DEMO</span>
          <span>Anonymous visitor on <strong>onaad.com/onam-2026-style-guide</strong></span>
        </div>
        <div className="oa-demo-bar-r">
          <button className={`oa-demo-toggle ${showEvents ? 'is-on' : ''}`} onClick={() => setShowEvents(!showEvents)}>
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7-10-7-10-7z"/><circle cx="12" cy="12" r="3"/></svg>
            Show tracking events
          </button>
          <a className="oa-demo-link" href="Lukstream.html">← Back to admin</a>
        </div>
      </div>
      {showEvents && <TrackingOverlay />}
    </>
  );
}

function TrackingOverlay() {
  const [events, setEvents] = useStateD([
    { t: '+0.0s', type: 'WIDGET_LOADED', data: 'wd_onaad_main · v1.4.2' },
    { t: '+0.2s', type: 'FEED_LOADED', data: '8 looks · 47 products · 142ms' },
    { t: '+1.4s', type: 'IMPRESSION × 8', data: 'all visible cards' },
    { t: '+2.4s', type: 'VIEWABLE_IMPRESSION × 3', data: 'cards 1, 2, 3 (>50%, 1s)' },
  ]);
  useEffectD(() => {
    const interval = setInterval(() => {
      const next = [
        { type: 'CARD_VIEW', data: 'Sai Pallavi pastel salwar' },
        { type: 'PRODUCT_VIEW', data: 'Pastel pink cotton salwar' },
        { type: 'PRODUCT_CLICK', data: 'Gold-plated jhumka · → Amazon' },
        { type: 'VIEWABLE_IMPRESSION', data: 'card 5' },
        { type: 'CARD_VIEW', data: 'Onam sadhya tissue saree' },
      ][Math.floor(Math.random() * 5)];
      setEvents((es) => {
        const newT = '+' + (parseFloat(es[es.length - 1].t) + Math.random() * 2 + 0.4).toFixed(1) + 's';
        return [...es.slice(-7), { t: newT, ...next }];
      });
    }, 2200);
    return () => clearInterval(interval);
  }, []);
  return (
    <div className="oa-track">
      <div className="oa-track-h">
        <span style={{ width: 8, height: 8, borderRadius: '50%', background: '#3D8B5A', display: 'inline-block', boxShadow: '0 0 0 4px rgba(61,139,90,0.2)' }} />
        <span>Live tracking events</span>
        <span className="oa-track-sub">→ events.lukstream.com/v1/batch</span>
      </div>
      <div className="oa-track-list">
        {events.map((e, i) => (
          <div key={i} className="oa-track-item">
            <span className="oa-track-t">{e.t}</span>
            <span className="oa-track-type">{e.type}</span>
            <span className="oa-track-data">{e.data}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

// Mount
ReactDOM.createRoot(document.getElementById('demo-root')).render(<OnaadSite />);
