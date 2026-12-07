import React from 'react';
import { ArrowRight } from 'lucide-react';
import { NEWS_ARTICLES, OPEN_ROLES, type NewsArticle, type OpenRole } from '../data/siteData';

const ISTANBUL_MOMENTS = [
  {
    label: 'Karaköy HQ · Whiteboarding order-book clearing',
    code: '41.0226° N, 28.9760° E',
    tone: '#EAECEF',
  },
  {
    label: 'Gebze-1 · 130kW liquid-cooled CDU manifold',
    code: 'PUE 1.09 · 45°C warm water',
    tone: '#E5ECF9',
  },
  {
    label: 'Bosphorus DWDM Ring · 0.31ms cross-strait',
    code: '400G Quantum-2 + DWDM',
    tone: '#F0F1F4',
  },
  {
    label: 'Esenyurt-1 · H200 SXM pod burn-in',
    code: '1,024 GPUs online',
    tone: '#EBECEE',
  },
];

export const NewsSection: React.FC<{
  onSelectArticle: (article: NewsArticle) => void;
  onSeeAllNews: () => void;
}> = ({ onSelectArticle, onSeeAllNews }) => {
  return (
    <section id="news" style={{ borderBottom: '1px solid var(--border-hairline)', position: 'relative' }}>
      <div className="section-block no-border-bottom" style={{ paddingBottom: 32 }}>
        <div className="section-tag">News</div>

        <h2 className="h2-editorial">
          <a href="#news" className="section-heading-btn">
            Latest news
            <span className="anchor-hash">#</span>
          </a>
        </h2>

        <div className="news-grid">
          {NEWS_ARTICLES.map((article) => (
            <button
              key={article.slug}
              type="button"
              className="news-card"
              onClick={() => onSelectArticle(article)}
            >
              <img src={article.image} alt={article.title} loading="lazy" />
              <div className="news-card-overlay">
                <span className="news-card-date">{article.date}</span>
                <span className="news-card-title">{article.title}</span>
              </div>
            </button>
          ))}
        </div>
      </div>

      <button type="button" className="section-footer-link" onClick={onSeeAllNews}>
        <span>See all news</span>
        <ArrowRight size={15} />
      </button>
    </section>
  );
};

export const CareersSection: React.FC<{
  onSelectRole: (role: OpenRole) => void;
}> = ({ onSelectRole }) => {
  return (
    <section id="careers" className="section-block">
      <div className="section-tag">Careers</div>

      <h2 className="h2-editorial">
        <a href="#careers" className="section-heading-btn">
          Help folks get supercomputers without risking it all
          <span className="anchor-hash">#</span>
        </a>
      </h2>

      <p className="prose-muted">
        We&apos;re a small, dense team in Karaköy &amp; Teknopark Istanbul building the order book
        and running the GPU clusters behind it. If you ship fast and enjoy solving hard systems,
        optical networking, or market design problems, we&apos;d love to talk.
      </p>

      {/* Horizontal Studio / Campus Strip */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(4, minmax(150px, 1fr))',
          gap: 10,
          marginTop: 22,
          overflowX: 'auto',
          paddingBottom: 4,
        }}
        aria-label="Istanbul studio and campus snapshots"
      >
        {ISTANBUL_MOMENTS.map((m) => (
          <div
            key={m.label}
            style={{
              background: m.tone,
              border: '1px solid var(--border-hairline)',
              borderRadius: 'var(--radius-md)',
              padding: '14px 14px 12px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              minHeight: 104,
            }}
          >
            <span
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: 10,
                color: 'var(--accent-blue)',
              }}
            >
              {m.code}
            </span>
            <span
              style={{
                fontSize: 12.5,
                lineHeight: 1.38,
                color: 'var(--text-primary)',
                fontWeight: 500,
              }}
            >
              {m.label}
            </span>
          </div>
        ))}
      </div>

      {/* Open Roles Table */}
      <div style={{ marginTop: 32 }}>
        <div
          style={{
            fontFamily: 'var(--font-mono)',
            fontSize: 11.5,
            color: 'var(--text-muted)',
            marginBottom: 10,
          }}
        >
          Open roles
        </div>

        <div className="roles-table" style={{ marginTop: 0 }}>
          {OPEN_ROLES.map((role) => (
            <button
              key={role.id}
              type="button"
              className="role-row"
              onClick={() => onSelectRole(role)}
            >
              <span style={{ color: 'var(--text-primary)', fontWeight: 500 }}>{role.title}</span>
              <span
                style={{
                  color: 'var(--text-muted)',
                  fontFamily: 'var(--font-mono)',
                  fontSize: 12,
                  whiteSpace: 'nowrap',
                }}
              >
                {role.department}
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};
