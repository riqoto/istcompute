import React from 'react';
import { ShieldCheck, Wind, Waves } from 'lucide-react';
import { BrandMark } from './BrandMark';
import type { RouteId } from '../data/siteData';

export const FooterSection: React.FC<{
  onNavigate: (route: RouteId) => void;
  onOpenContact: () => void;
  onOpenSignup: () => void;
}> = ({ onNavigate, onOpenContact, onOpenSignup }) => {
  return (
    <footer style={{ padding: '44px 40px 28px' }}>
      {/* Top Compliance + Istanbul Live Telemetry Bar */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: 14,
          paddingBottom: 28,
          borderBottom: '1px solid var(--border-hairline)',
          fontSize: 12,
          color: 'var(--text-muted)',
        }}
      >
        <button
          type="button"
          onClick={() => onNavigate('status')}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 8,
            background: 'var(--bg-surface)',
            border: '1px solid var(--border-hairline)',
            borderRadius: 999,
            padding: '5px 12px',
            fontSize: 11.5,
            color: 'var(--text-secondary)',
          }}
        >
          <ShieldCheck size={14} color="#2563EB" />
          <span style={{ fontFamily: 'var(--font-mono)' }}>ISO 27001 · KVKK · SOC 2</span>
        </button>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 18,
            flexWrap: 'wrap',
            fontFamily: 'var(--font-mono)',
            fontSize: 11.5,
          }}
        >
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
            <Waves size={13} color="#71717A" />
            Bosphorus tide 0.4–0.9m
          </span>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
            <Wind size={13} color="#71717A" />
            Poyraz 9kts ↙
          </span>
          <span>Gebze PUE 1.09</span>
        </div>
      </div>

      {/* 5-Column Directory */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(110px, 1fr))',
          gap: 24,
          padding: '28px 0 32px',
          fontSize: 13,
        }}
      >
        <div>
          <div style={{ fontWeight: 500, color: 'var(--text-primary)', marginBottom: 10 }}>
            Company
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 6, color: 'var(--text-muted)' }}>
            <button type="button" className="nav-item" onClick={() => onNavigate('about')}>
              About
            </button>
            <button type="button" className="nav-item" onClick={() => onNavigate('news')}>
              News
            </button>
            <button type="button" className="nav-item" onClick={onOpenContact}>
              Contact
            </button>
          </div>
        </div>

        <div>
          <div style={{ fontWeight: 500, color: 'var(--text-primary)', marginBottom: 10 }}>
            Resources
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 6, color: 'var(--text-muted)' }}>
            <button type="button" className="nav-item" onClick={() => onNavigate('docs')}>
              Docs
            </button>
            <button type="button" className="nav-item" onClick={() => onNavigate('clusters-to-spec')}>
              Own a cluster
            </button>
            <button type="button" className="nav-item" onClick={() => onNavigate('requirements')}>
              Cluster specs
            </button>
            <button type="button" className="nav-item" onClick={() => onNavigate('faq')}>
              FAQ
            </button>
          </div>
        </div>

        <div>
          <div style={{ fontWeight: 500, color: 'var(--text-primary)', marginBottom: 10 }}>
            Platform
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 6, color: 'var(--text-muted)' }}>
            <button type="button" className="nav-item" onClick={onOpenSignup}>
              Console
            </button>
            <button type="button" className="nav-item" onClick={() => onNavigate('status')}>
              System status
            </button>
            <a className="nav-item" href="#cli">
              ist CLI
            </a>
          </div>
        </div>

        <div>
          <div style={{ fontWeight: 500, color: 'var(--text-primary)', marginBottom: 10 }}>
            Legal
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 6, color: 'var(--text-muted)' }}>
            <button type="button" className="nav-item" onClick={() => onNavigate('faq')}>
              KVKK &amp; Privacy
            </button>
            <button type="button" className="nav-item" onClick={() => onNavigate('faq')}>
              Sublease Terms
            </button>
            <button type="button" className="nav-item" onClick={() => onNavigate('status')}>
              Trust Center
            </button>
          </div>
        </div>

        <div>
          <div style={{ fontWeight: 500, color: 'var(--text-primary)', marginBottom: 10 }}>
            Media
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 6, color: 'var(--text-muted)' }}>
            <button type="button" className="nav-item" onClick={() => onNavigate('about')}>
              Press Kit (8.4MB)
            </button>
            <button type="button" className="nav-item" onClick={() => onNavigate('news')}>
              X / @istcompute
            </button>
            <button type="button" className="nav-item" onClick={() => onNavigate('docs')}>
              GitHub
            </button>
          </div>
        </div>
      </div>

      {/* Colophon Row */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: 10,
          fontSize: 12,
          color: 'var(--text-muted)',
          marginBottom: 20,
        }}
      >
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
          <BrandMark size={16} />
          <span>©2026 istcompute</span>
        </span>
        <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11.5 }}>
          made with love in Istanbul
        </span>
      </div>

      {/* Panoramic Bosphorus Photograph */}
      <div
        style={{
          position: 'relative',
          borderRadius: 'var(--radius-md)',
          overflow: 'hidden',
          border: '1px solid var(--border-hairline)',
          height: 210,
        }}
      >
        <img
          src="/images/bosphorus-panoramic.jpg"
          alt="Bosphorus Strait at blue hour dusk, Istanbul"
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            objectPosition: 'center 52%',
          }}
        />
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: 'linear-gradient(to top, rgba(10,14,22,0.55) 0%, transparent 45%)',
            display: 'flex',
            alignItems: 'flex-end',
            justifyContent: 'space-between',
            padding: '12px 16px',
          }}
        >
          <span
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: 11,
              color: 'rgba(255,255,255,0.88)',
            }}
          >
            Bosphorus Strait, Istanbul
          </span>
          <span
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: 10.5,
              color: 'rgba(255,255,255,0.72)',
            }}
          >
            41.0451° N · 29.0342° E
          </span>
        </div>
      </div>
    </footer>
  );
};
