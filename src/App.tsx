import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { BrandMark } from './components/BrandMark';
import { HeroSchematic } from './components/HeroSchematic';
import { CustomerLogoStrip } from './components/CustomerLogoStrip';
import { ResellSimulator } from './components/ResellSimulator';
import { InfinibandMatrix } from './components/InfinibandMatrix';
import { CliTerminal } from './components/CliTerminal';
import { NewsSection, CareersSection } from './components/NewsAndCareers';
import { FooterSection } from './components/FooterSection';
import { SubPageView } from './components/SubPages';
import { ContactModal, SignupModal, RoleModal } from './components/Modals';
import {
  NEWS_ARTICLES,
  generateMarkdownDocument,
  type NewsArticle,
  type OpenRole,
  type RouteId,
} from './data/siteData';

export function App() {
  const [route, setRoute] = useState<RouteId>('home');
  const [selectedArticle, setSelectedArticle] = useState<NewsArticle | null>(null);
  const [markdownMode, setMarkdownMode] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const [contactOpen, setContactOpen] = useState(false);
  const [authModal, setAuthModal] = useState<{ open: boolean; mode: 'signup' | 'login' }>({
    open: false,
    mode: 'signup',
  });
  const [activeRole, setActiveRole] = useState<OpenRole | null>(null);

  const navigate = (nextRoute: RouteId) => {
    setRoute(nextRoute);
    setSelectedArticle(null);
    setMarkdownMode(false);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openArticle = (article: NewsArticle) => {
    setRoute('news');
    setSelectedArticle(article);
    setMarkdownMode(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navItems: { label: string; route?: RouteId; action?: () => void }[] = [
    { label: 'Home', route: 'home' },
    { label: 'About', route: 'about' },
    { label: 'News', route: 'news' },
    { label: 'Docs', route: 'docs' },
    { label: 'Contact', action: () => setContactOpen(true) },
    { label: 'Own a cluster', route: 'clusters-to-spec' },
    { label: 'Specs', route: 'requirements' },
    { label: 'FAQ', route: 'faq' },
  ];

  return (
    <>
      {/* Mobile Sticky Header */}
      <header className="mobile-header">
        <button
          type="button"
          onClick={() => navigate('home')}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 8,
            background: 'none',
            border: 'none',
            padding: 0,
          }}
        >
          <BrandMark size={20} />
          <span className="brand-wordmark">istcompute</span>
        </button>

        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <button
            type="button"
            className="btn-primary"
            style={{ padding: '5px 11px', fontSize: 12.5 }}
            onClick={() => setAuthModal({ open: true, mode: 'signup' })}
          >
            Sign up
          </button>
          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            aria-label="Toggle menu"
            style={{ background: 'none', border: 'none', padding: 4, color: 'var(--text-primary)' }}
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </header>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="mobile-drawer">
          {navItems.map((item) => (
            <button
              key={item.label}
              type="button"
              className={`nav-item ${item.route && route === item.route ? 'active' : ''}`}
              style={{ fontSize: 16, padding: '6px 0' }}
              onClick={() => {
                if (item.action) {
                  setMobileMenuOpen(false);
                  item.action();
                } else if (item.route) {
                  navigate(item.route);
                }
              }}
            >
              {item.label}
            </button>
          ))}
          <hr style={{ border: 'none', borderTop: '1px solid var(--border-hairline)', width: '100%' }} />
          <button
            type="button"
            className="nav-item"
            style={{ fontSize: 16 }}
            onClick={() => {
              setMobileMenuOpen(false);
              setAuthModal({ open: true, mode: 'login' });
            }}
          >
            Login
          </button>
          <button
            type="button"
            className="nav-item"
            style={{ fontSize: 16 }}
            onClick={() => {
              setMobileMenuOpen(false);
              setAuthModal({ open: true, mode: 'signup' });
            }}
          >
            Sign up
          </button>
        </div>
      )}

      {/* 3-Column Architectural Grid */}
      <div className="app-shell">
        {/* Left Navigation Rail */}
        <aside className="left-rail" aria-label="Primary navigation">
          <div>
            <button
              type="button"
              className="brand-link"
              onClick={() => navigate('home')}
              style={{ background: 'none', border: 'none', padding: 0 }}
            >
              <BrandMark size={22} />
              <span className="brand-wordmark">istcompute</span>
            </button>

            <nav className="nav-group">
              {navItems.map((item) => (
                <button
                  key={item.label}
                  type="button"
                  className={`nav-item ${item.route && route === item.route && !markdownMode ? 'active' : ''}`}
                  onClick={() => (item.action ? item.action() : item.route && navigate(item.route))}
                >
                  {item.label}
                </button>
              ))}
            </nav>

            <div className="nav-group">
              <button
                type="button"
                className="nav-item"
                onClick={() => setAuthModal({ open: true, mode: 'login' })}
              >
                Login
              </button>
              <button
                type="button"
                className="nav-item"
                onClick={() => setAuthModal({ open: true, mode: 'signup' })}
              >
                Sign up
              </button>
            </div>
          </div>

          <div className="left-rail-footer">
            <button
              type="button"
              className={`md-toggle-btn ${markdownMode ? 'active' : ''}`}
              onClick={() => setMarkdownMode((m) => !m)}
              title="View page as Markdown"
            >
              <span>M↓</span>
            </button>

            <button
              type="button"
              className="status-pill"
              style={{ background: 'none', border: 'none', padding: 0, textAlign: 'left' }}
              onClick={() => navigate('status')}
            >
              <span className="status-dot" />
              <span>All systems normal</span>
            </button>
          </div>
        </aside>

        {/* Center Framed Main Column */}
        <main className="center-column">
          {markdownMode ? (
            <section className="section-block">
              <div className="section-tag">Markdown</div>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  marginBottom: 16,
                }}
              >
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--text-muted)' }}>
                  /index.md · Raw Markdown representation
                </span>
                <button
                  type="button"
                  className="btn-secondary"
                  style={{ padding: '4px 10px', fontSize: 12 }}
                  onClick={() => setMarkdownMode(false)}
                >
                  Exit Markdown
                </button>
              </div>
              <pre
                style={{
                  background: 'var(--bg-terminal)',
                  border: '1px solid var(--border-hairline)',
                  borderRadius: 'var(--radius-md)',
                  padding: 20,
                  fontFamily: 'var(--font-mono)',
                  fontSize: 12.5,
                  lineHeight: 1.65,
                  whiteSpace: 'pre-wrap',
                  color: 'var(--text-primary)',
                  margin: 0,
                }}
              >
                {generateMarkdownDocument(route)}
              </pre>
            </section>
          ) : route !== 'home' ? (
            <SubPageView
              route={route}
              selectedArticle={selectedArticle}
              onSelectArticle={setSelectedArticle}
              onNavigate={navigate}
              onOpenContact={() => setContactOpen(true)}
              onOpenSignup={() => setAuthModal({ open: true, mode: 'signup' })}
            />
          ) : (
            <>
              {/* Hero Section */}
              <section style={{ position: 'relative' }}>
                <div className="section-block no-border-bottom" style={{ paddingBottom: 0 }}>
                  <h1 className="h1-editorial">Supercomputers you can sublease</h1>

                  <p className="prose-muted">
                    Istanbul Compute exists to give ambitious teams across Europe, Türkiye, and MENA
                    serious compute without overbuying, underutilizing, or taking on unnecessary
                    risk.
                  </p>

                  <p className="prose-muted">
                    We build data centers along the Bosphorus corridor, the GPU clusters inside them,
                    &amp; the cloud on top. Get VMs &amp; Bare Metal from the only cloud designed to
                    let you sublease your reserved capacity when plans change.
                  </p>

                  <div className="btn-row">
                    <button
                      type="button"
                      className="btn-primary"
                      onClick={() => setAuthModal({ open: true, mode: 'signup' })}
                    >
                      Sign up
                    </button>
                    <button
                      type="button"
                      className="btn-secondary"
                      onClick={() => setContactOpen(true)}
                    >
                      Talk to sales
                    </button>
                  </div>
                </div>

                {/* Signature Wide Architectural Cluster Schematic flush to hairline & logo strip */}
                <HeroSchematic />
              </section>

              {/* Monochrome Ecosystem Strip */}
              <CustomerLogoStrip />

              {/* Resell Section + Right Rail Ledger */}
              <ResellSimulator onOpenOrderBook={() => navigate('docs')} />

              {/* Elastic InfiniBand Partitions */}
              <InfinibandMatrix onExplore={() => openArticle(NEWS_ARTICLES[0])} />

              {/* Interactive CLI Section */}
              <CliTerminal onOpenDocs={() => navigate('docs')} />

              {/* Latest News */}
              <NewsSection
                onSelectArticle={openArticle}
                onSeeAllNews={() => navigate('news')}
              />

              {/* Careers & Open Roles */}
              <CareersSection onSelectRole={(r) => setActiveRole(r)} />
            </>
          )}

          {/* Footer + Bosphorus Panoramic */}
          <FooterSection
            onNavigate={navigate}
            onOpenContact={() => setContactOpen(true)}
            onOpenSignup={() => setAuthModal({ open: true, mode: 'signup' })}
          />
        </main>

        {/* Right Architectural Margin Column */}
        <div className="right-rail-overlay" aria-hidden="true" />
      </div>

      {/* Modals */}
      <ContactModal open={contactOpen} onClose={() => setContactOpen(false)} />
      <SignupModal
        open={authModal.open}
        mode={authModal.mode}
        onClose={() => setAuthModal((prev) => ({ ...prev, open: false }))}
      />
      <RoleModal
        role={activeRole}
        onClose={() => setActiveRole(null)}
        onApply={() => setContactOpen(true)}
      />
    </>
  );
}

export default App;
