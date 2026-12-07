import React, { useState } from 'react';
import { ArrowLeft, ChevronDown, ChevronUp, CheckCircle2 } from 'lucide-react';
import {
  FAQ_ENTRIES,
  HARDWARE_SPECS,
  NEWS_ARTICLES,
  type NewsArticle,
  type RouteId,
} from '../data/siteData';

export const SubPageView: React.FC<{
  route: RouteId;
  selectedArticle: NewsArticle | null;
  onSelectArticle: (a: NewsArticle | null) => void;
  onNavigate: (r: RouteId) => void;
  onOpenContact: () => void;
  onOpenSignup: () => void;
}> = ({ route, selectedArticle, onSelectArticle, onNavigate, onOpenContact, onOpenSignup }) => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [specVersion, setSpecVersion] = useState<'v2.1.0' | 'v2.0.0' | 'v1.4.0'>('v2.1.0');

  if (route === 'news' && selectedArticle) {
    return (
      <article className="section-block">
        <div className="section-tag">News</div>
        <button
          type="button"
          onClick={() => onSelectArticle(null)}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 6,
            background: 'none',
            border: 'none',
            padding: 0,
            color: 'var(--text-muted)',
            fontSize: 13,
            marginBottom: 18,
          }}
        >
          <ArrowLeft size={14} />
          <span>All news</span>
        </button>

        <div
          style={{
            fontFamily: 'var(--font-mono)',
            fontSize: 11.5,
            color: 'var(--text-muted)',
            marginBottom: 8,
          }}
        >
          {selectedArticle.date} · {selectedArticle.category} · {selectedArticle.readTime}
        </div>

        <h1 className="h1-editorial">{selectedArticle.title}</h1>

        <div
          style={{
            borderRadius: 'var(--radius-md)',
            overflow: 'hidden',
            border: '1px solid var(--border-hairline)',
            height: 290,
            margin: '22px 0 26px',
          }}
        >
          <img
            src={selectedArticle.image}
            alt={selectedArticle.title}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
        </div>

        <p style={{ fontSize: 16, lineHeight: 1.65, color: 'var(--text-primary)', marginBottom: 20 }}>
          {selectedArticle.summary}
        </p>

        {selectedArticle.body.map((para, i) => (
          <p key={i} className="prose-muted" style={{ maxWidth: '100%', fontSize: 15 }}>
            {para}
          </p>
        ))}

        <div className="btn-row" style={{ marginTop: 28 }}>
          <button type="button" className="btn-primary" onClick={onOpenSignup}>
            Launch on istcompute
          </button>
          <button type="button" className="btn-secondary" onClick={onOpenContact}>
            Talk to engineering
          </button>
        </div>
      </article>
    );
  }

  if (route === 'news') {
    return (
      <section className="section-block">
        <div className="section-tag">News</div>
        <h1 className="h1-editorial">News &amp; engineering dispatches</h1>
        <p className="prose-muted">
          Announcements, benchmarks, and infrastructure updates from Karaköy and Gebze.
        </p>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 18, marginTop: 26 }}>
          {NEWS_ARTICLES.map((article) => (
            <button
              key={article.slug}
              type="button"
              onClick={() => onSelectArticle(article)}
              style={{
                display: 'grid',
                gridTemplateColumns: '160px 1fr',
                gap: 18,
                padding: 14,
                border: '1px solid var(--border-hairline)',
                borderRadius: 'var(--radius-md)',
                background: '#ffffff',
                textAlign: 'left',
              }}
            >
              <img
                src={article.image}
                alt={article.title}
                style={{
                  width: '100%',
                  height: 112,
                  objectFit: 'cover',
                  borderRadius: 5,
                }}
              />
              <div>
                <div
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: 11,
                    color: 'var(--text-muted)',
                    marginBottom: 4,
                  }}
                >
                  {article.date} · {article.category}
                </div>
                <div
                  style={{
                    fontFamily: 'var(--font-serif)',
                    fontSize: 19,
                    lineHeight: 1.25,
                    color: 'var(--text-primary)',
                    marginBottom: 6,
                  }}
                >
                  {article.title}
                </div>
                <div style={{ fontSize: 13.5, color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                  {article.summary}
                </div>
              </div>
            </button>
          ))}
        </div>
      </section>
    );
  }

  if (route === 'about') {
    return (
      <section className="section-block">
        <div className="section-tag">About</div>
        <h1 className="h1-editorial">Why we built Istanbul Compute</h1>
        <p className="prose-muted">
          Ambitious AI labs across Türkiye, Europe, and MENA shouldn&apos;t have to sign rigid
          three-year take-or-pay contracts—or ship model weights across oceans—just to train on
          non-blocking InfiniBand supercomputers.
        </p>
        <p className="prose-muted">
          Istanbul Compute operates liquid-cooled GPU halls in Gebze (Asian side) and low-latency
          compute pods in Esenyurt (European side), joined by dual-diverse DWDM optical paths under
          and across the Bosphorus. Every GPU sits on a unified physical-settlement order book so
          you can scale up for pre-training and sublease idle hours back whenever plans shift.
        </p>

        <div
          style={{
            marginTop: 28,
            border: '1px solid var(--border-hairline)',
            borderRadius: 'var(--radius-md)',
            overflow: 'hidden',
          }}
        >
          <div
            style={{
              background: 'var(--bg-surface)',
              padding: '10px 16px',
              fontFamily: 'var(--font-mono)',
              fontSize: 11.5,
              color: 'var(--text-muted)',
              borderBottom: '1px solid var(--border-hairline)',
            }}
          >
            BOSPHORUS OPTICAL CORRIDOR LATENCY (MEASURED RTT)
          </div>
          {[
            ['Gebze-1 ↔ Esenyurt-1 (Cross-Bosphorus)', '0.31 ms', '400G DWDM Ring'],
            ['Istanbul ↔ Sofia', '6.20 ms', 'Terrestrial Diverse'],
            ['Istanbul ↔ Frankfurt (DE-CIX)', '17.40 ms', 'Primary Euro Trunk'],
            ['Istanbul ↔ Riyadh / Dubai', '21.80 ms', 'MENA Direct'],
          ].map(([corridor, rtt, path]) => (
            <div
              key={corridor}
              style={{
                display: 'grid',
                gridTemplateColumns: '1fr auto auto',
                gap: 16,
                padding: '11px 16px',
                borderBottom: '1px solid var(--border-hairline)',
                fontSize: 13.5,
                alignItems: 'center',
              }}
            >
              <span style={{ color: 'var(--text-primary)' }}>{corridor}</span>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--text-muted)' }}>
                {path}
              </span>
              <span
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: 12.5,
                  color: 'var(--accent-blue)',
                  fontWeight: 500,
                }}
              >
                {rtt}
              </span>
            </div>
          ))}
        </div>

        <div className="btn-row" style={{ marginTop: 26 }}>
          <button type="button" className="btn-primary" onClick={onOpenSignup}>
            Sign up
          </button>
          <button type="button" className="btn-secondary" onClick={onOpenContact}>
            Talk to sales
          </button>
        </div>
      </section>
    );
  }

  if (route === 'docs') {
    return (
      <section className="section-block">
        <div className="section-tag">Docs</div>
        <h1 className="h1-editorial">Istanbul Compute CLI &amp; Fabric Docs</h1>
        <p className="prose-muted">
          Everything you need to reserve, sublease, and partition GPU clusters via{' '}
          <code style={{ fontFamily: 'var(--font-mono)' }}>ist</code>, Slurm, or Kubernetes.
        </p>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 22, marginTop: 26 }}>
          <div>
            <h3 style={{ fontSize: 15, fontWeight: 600, marginBottom: 8 }}>1. Install &amp; authenticate</h3>
            <pre style={codeBlockStyle}>
{`curl -fsSL https://istcompute.com/install.sh | sh
ist auth login`}
            </pre>
          </div>

          <div>
            <h3 style={{ fontSize: 15, fontWeight: 600, marginBottom: 8 }}>
              2. Reserve or sublease GPU blocks
            </h3>
            <pre style={codeBlockStyle}>
{`# Buy 64x H200 GPUs in Gebze (ist-east) for 7 days
ist buy --count 64 --gpu h200 --region ist-east --duration 7d

# Sublease 16 idle GPUs back onto the order book
ist sell --count 16 --min-rate 2.90 --contract IST-90412`}
            </pre>
          </div>

          <div>
            <h3 style={{ fontSize: 15, fontWeight: 600, marginBottom: 8 }}>
              3. Create an Elastic InfiniBand Partition
            </h3>
            <pre style={codeBlockStyle}>
{`ist partitions create --name pretrain-v4 --campus ist-east --bw 400g
ist instances create --name worker-01 --partition pretrain-v4 --image ubuntu-24.04-cuda12.8`}
            </pre>
          </div>
        </div>
      </section>
    );
  }

  if (route === 'clusters-to-spec') {
    return (
      <section className="section-block">
        <div className="section-tag">Own a cluster</div>
        <h1 className="h1-editorial">Clusters-to-Spec: monetize idle GPU halls</h1>
        <p className="prose-muted">
          If you operate an institutional GPU cluster or colocation hall in Türkiye, Eastern Europe,
          or MENA, build to Istanbul Compute&apos;s open hardware spec and plug directly into our
          order-book liquidity.
        </p>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
            gap: 12,
            margin: '24px 0',
          }}
        >
          {[
            ['+35.2%', 'Average utilization uplift'],
            ['< 4 mo', 'Typical capital reclaim boost'],
            ['$0', 'Customer egress overhead'],
          ].map(([stat, desc]) => (
            <div
              key={stat}
              style={{
                background: 'var(--bg-surface)',
                border: '1px solid var(--border-hairline)',
                borderRadius: 'var(--radius-md)',
                padding: '16px 18px',
              }}
            >
              <div
                style={{
                  fontFamily: 'var(--font-serif)',
                  fontSize: 28,
                  color: 'var(--accent-blue)',
                  lineHeight: 1.1,
                }}
              >
                {stat}
              </div>
              <div style={{ fontSize: 12.5, color: 'var(--text-secondary)', marginTop: 6 }}>
                {desc}
              </div>
            </div>
          ))}
        </div>

        <div className="btn-row">
          <button type="button" className="btn-primary" onClick={() => onNavigate('requirements')}>
            Inspect hardware spec (v2.1.0)
          </button>
          <button type="button" className="btn-secondary" onClick={onOpenContact}>
            Partner with us
          </button>
        </div>
      </section>
    );
  }

  if (route === 'requirements') {
    return (
      <section className="section-block">
        <div className="section-tag">Specs</div>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: 12,
          }}
        >
          <h1 className="h1-editorial" style={{ marginBottom: 6 }}>
            Cluster Hardware Requirements
          </h1>
          <div style={{ display: 'flex', gap: 6 }}>
            {(['v2.1.0', 'v2.0.0', 'v1.4.0'] as const).map((v) => (
              <button
                key={v}
                type="button"
                onClick={() => setSpecVersion(v)}
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: 11.5,
                  padding: '4px 9px',
                  borderRadius: 4,
                  border: '1px solid var(--border-hairline)',
                  background: specVersion === v ? 'var(--text-primary)' : 'var(--bg-surface)',
                  color: specVersion === v ? '#ffffff' : 'var(--text-secondary)',
                }}
              >
                {v}
              </button>
            ))}
          </div>
        </div>

        <p className="prose-muted">
          Reference compute, RDMA fabric, and thermal envelopes required for Istanbul Compute
          order-book admission ({specVersion}).
        </p>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 14, marginTop: 24 }}>
          {HARDWARE_SPECS.map((spec) => (
            <div
              key={spec.sku}
              style={{
                border: '1px solid var(--border-hairline)',
                borderRadius: 'var(--radius-md)',
                padding: '18px 20px',
                background: '#ffffff',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  marginBottom: 10,
                }}
              >
                <strong style={{ fontSize: 16 }}>{spec.system}</strong>
                <span
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: 11.5,
                    color: 'var(--accent-blue)',
                    background: 'var(--accent-blue-soft)',
                    padding: '2px 8px',
                    borderRadius: 4,
                  }}
                >
                  {spec.sku}
                </span>
              </div>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))',
                  gap: 8,
                  fontSize: 13,
                  color: 'var(--text-secondary)',
                }}
              >
                <div>
                  <span style={{ color: 'var(--text-muted)' }}>Compute: </span>
                  {spec.gpus}
                </div>
                <div>
                  <span style={{ color: 'var(--text-muted)' }}>Memory: </span>
                  {spec.vram}
                </div>
                <div>
                  <span style={{ color: 'var(--text-muted)' }}>Fabric: </span>
                  {spec.interconnect}
                </div>
                <div>
                  <span style={{ color: 'var(--text-muted)' }}>Cooling: </span>
                  {spec.cooling}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    );
  }

  if (route === 'faq') {
    return (
      <section className="section-block">
        <div className="section-tag">FAQ</div>
        <h1 className="h1-editorial">Frequently asked questions</h1>
        <p className="prose-muted">
          How our physical-settlement order book, InfiniBand fabrics, and Istanbul campuses work.
        </p>

        <div className="faq-list">
          {FAQ_ENTRIES.map((item, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div key={item.q} className="faq-item">
                <button
                  type="button"
                  className="faq-trigger"
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                >
                  <span>{item.q}</span>
                  {isOpen ? (
                    <ChevronUp size={16} color="#71717A" />
                  ) : (
                    <ChevronDown size={16} color="#71717A" />
                  )}
                </button>
                {isOpen && <div className="faq-answer-box">{item.a}</div>}
              </div>
            );
          })}
        </div>
      </section>
    );
  }

  // status page
  return (
    <section className="section-block">
      <div className="section-tag">Status</div>
      <h1 className="h1-editorial">All systems normal</h1>
      <p className="prose-muted">
        Real-time operational health for Istanbul Compute campuses, InfiniBand fabrics, and the
        order-book matching engine.
      </p>

      <div
        style={{
          marginTop: 24,
          border: '1px solid var(--border-hairline)',
          borderRadius: 'var(--radius-md)',
          overflow: 'hidden',
        }}
      >
        {[
          ['ist-east · Gebze-1 Hall A (GB300 / B300)', 'Operational', '99.99% uptime'],
          ['ist-west · Esenyurt-1 (H200 / H100)', 'Operational', '99.98% uptime'],
          ['Bosphorus DWDM Optical Ring', 'Operational', '0.31ms RTT'],
          ['Order Book & Physical Settlement API', 'Operational', '11ms p99'],
          ['Elastic InfiniBand Control Plane', 'Operational', 'Healthy'],
        ].map(([service, state, metric]) => (
          <div
            key={service}
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '13px 18px',
              borderBottom: '1px solid var(--border-hairline)',
              fontSize: 13.5,
            }}
          >
            <span style={{ fontWeight: 500 }}>{service}</span>
            <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11.5, color: 'var(--text-muted)' }}>
                {metric}
              </span>
              <span
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 5,
                  color: '#15803D',
                  fontSize: 12.5,
                  fontWeight: 500,
                }}
              >
                <CheckCircle2 size={14} />
                {state}
              </span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

const codeBlockStyle: React.CSSProperties = {
  background: 'var(--bg-terminal)',
  border: '1px solid var(--border-hairline)',
  borderRadius: 'var(--radius-md)',
  padding: '14px 16px',
  fontFamily: 'var(--font-mono)',
  fontSize: 12.5,
  lineHeight: 1.6,
  overflowX: 'auto',
  margin: 0,
};
