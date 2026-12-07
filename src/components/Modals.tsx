import React, { useState } from 'react';
import { X, CheckCircle2, Terminal } from 'lucide-react';
import type { OpenRole } from '../data/siteData';

export const ContactModal: React.FC<{
  open: boolean;
  onClose: () => void;
}> = ({ open, onClose }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [gpuScale, setGpuScale] = useState('64–256 GPUs (Pre-training / Fine-tuning)');
  const [message, setMessage] = useState('');
  const [agreed, setAgreed] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  if (!open) return null;

  const isValid = email.trim().includes('@') && agreed;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isValid) return;
    setSubmitted(true);
  };

  return (
    <div className="modal-backdrop" onClick={onClose} role="dialog" aria-modal="true" aria-label="Contact us">
      <div className="modal-panel" onClick={(e) => e.stopPropagation()}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 14 }}>
          <h3 className="h2-editorial" style={{ margin: 0, fontSize: 22 }}>
            Contact us
          </h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            style={{ background: 'none', border: 'none', color: 'var(--text-muted)', padding: 4 }}
          >
            <X size={18} />
          </button>
        </div>

        {submitted ? (
          <div style={{ padding: '16px 0' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
              <CheckCircle2 size={20} color="#15803D" />
              <strong style={{ fontSize: 15 }}>Request logged with our Istanbul team</strong>
            </div>
            <p className="prose-muted" style={{ fontSize: 13.5 }}>
              Thanks{name ? `, ${name}` : ''}. An infrastructure engineer in Karaköy will reply to{' '}
              <code style={{ fontFamily: 'var(--font-mono)' }}>{email}</code> within one business
              day with current B300 / H200 availability in Gebze and Esenyurt.
            </p>
            <button
              type="button"
              className="btn-primary"
              style={{ marginTop: 12 }}
              onClick={() => {
                setSubmitted(false);
                onClose();
              }}
            >
              Done
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <p style={{ fontSize: 13.5, color: 'var(--text-secondary)', margin: '0 0 4px' }}>
              Reserve a dedicated block, ask about InfiniBand partitions, or discuss hosting a
              cluster in Istanbul.
            </p>

            <label style={{ display: 'flex', flexDirection: 'column', gap: 4, fontSize: 12.5 }}>
              <span>Name</span>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Deniz Kaya"
                style={inputStyle}
              />
            </label>

            <label style={{ display: 'flex', flexDirection: 'column', gap: 4, fontSize: 12.5 }}>
              <span>Email *</span>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="team@company.com"
                style={inputStyle}
              />
            </label>

            <label style={{ display: 'flex', flexDirection: 'column', gap: 4, fontSize: 12.5 }}>
              <span>Company / Lab</span>
              <input
                type="text"
                value={company}
                onChange={(e) => setCompany(e.target.value)}
                placeholder="Bosphorus AI"
                style={inputStyle}
              />
            </label>

            <label style={{ display: 'flex', flexDirection: 'column', gap: 4, fontSize: 12.5 }}>
              <span>Target Cluster Scale</span>
              <select value={gpuScale} onChange={(e) => setGpuScale(e.target.value)} style={inputStyle}>
                <option>8–32 GPUs (VMs / Evaluation)</option>
                <option>64–256 GPUs (Pre-training / Fine-tuning)</option>
                <option>512+ GPUs (Bare Metal + InfiniBand)</option>
                <option>Cluster Owner (Clusters-to-Spec)</option>
              </select>
            </label>

            <label style={{ display: 'flex', flexDirection: 'column', gap: 4, fontSize: 12.5 }}>
              <span>Message</span>
              <textarea
                rows={3}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tell us about your workload, timeline, and GPU preference..."
                style={{ ...inputStyle, resize: 'vertical' }}
              />
            </label>

            <label style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 12, color: 'var(--text-secondary)' }}>
              <input type="checkbox" checked={agreed} onChange={(e) => setAgreed(e.target.checked)} />
              <span>I agree to the Istanbul Compute Privacy Policy &amp; KVKK notice.</span>
            </label>

            <button
              type="submit"
              className="btn-primary"
              disabled={!isValid}
              style={{
                opacity: isValid ? 1 : 0.45,
                cursor: isValid ? 'pointer' : 'not-allowed',
                marginTop: 6,
              }}
            >
              Submit
            </button>
          </form>
        )}
      </div>
    </div>
  );
};

export const SignupModal: React.FC<{
  open: boolean;
  mode: 'signup' | 'login';
  onClose: () => void;
}> = ({ open, mode, onClose }) => {
  const [email, setEmail] = useState('');
  const [region, setRegion] = useState('ist-east (Gebze-1)');
  const [sent, setSent] = useState(false);

  if (!open) return null;

  return (
    <div className="modal-backdrop" onClick={onClose} role="dialog" aria-modal="true" aria-label="Console access">
      <div className="modal-panel" onClick={(e) => e.stopPropagation()}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 14 }}>
          <h3 className="h2-editorial" style={{ margin: 0, fontSize: 22 }}>
            {mode === 'login' ? 'Sign in to istcompute' : 'Get cluster access'}
          </h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            style={{ background: 'none', border: 'none', color: 'var(--text-muted)', padding: 4 }}
          >
            <X size={18} />
          </button>
        </div>

        {sent ? (
          <div>
            <p className="prose-muted" style={{ fontSize: 13.5 }}>
              Magic link prepared for <code style={{ fontFamily: 'var(--font-mono)' }}>{email}</code>{' '}
              with default campus <code style={{ fontFamily: 'var(--font-mono)' }}>{region}</code>.
            </p>
            <div
              style={{
                background: 'var(--bg-terminal)',
                border: '1px solid var(--border-hairline)',
                borderRadius: 6,
                padding: 12,
                fontFamily: 'var(--font-mono)',
                fontSize: 12,
                marginTop: 10,
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, color: 'var(--accent-blue)', marginBottom: 4 }}>
                <Terminal size={13} />
                <span>Next step via CLI</span>
              </div>
              ist auth login --email {email}
            </div>
            <button
              type="button"
              className="btn-primary"
              style={{ marginTop: 14 }}
              onClick={() => {
                setSent(false);
                onClose();
              }}
            >
              Close
            </button>
          </div>
        ) : (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (email.includes('@')) setSent(true);
            }}
            style={{ display: 'flex', flexDirection: 'column', gap: 12 }}
          >
            <p style={{ fontSize: 13.5, color: 'var(--text-secondary)', margin: 0 }}>
              Access the physical-settlement order book, spin up VMs in &lt;50s, or list idle GPUs
              for resale.
            </p>

            <label style={{ display: 'flex', flexDirection: 'column', gap: 4, fontSize: 12.5 }}>
              <span>Work or academic email</span>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@lab.edu.tr"
                style={inputStyle}
              />
            </label>

            {mode === 'signup' && (
              <label style={{ display: 'flex', flexDirection: 'column', gap: 4, fontSize: 12.5 }}>
                <span>Preferred Istanbul Campus</span>
                <select value={region} onChange={(e) => setRegion(e.target.value)} style={inputStyle}>
                  <option>ist-east (Gebze-1)</option>
                  <option>ist-west (Esenyurt-1)</option>
                  <option>Dual-Campus (Cross-Bosphorus)</option>
                </select>
              </label>
            )}

            <button type="submit" className="btn-primary" style={{ marginTop: 6 }}>
              {mode === 'login' ? 'Send magic link' : 'Create account'}
            </button>
          </form>
        )}
      </div>
    </div>
  );
};

export const RoleModal: React.FC<{
  role: OpenRole | null;
  onClose: () => void;
  onApply: () => void;
}> = ({ role, onClose, onApply }) => {
  if (!role) return null;
  return (
    <div className="modal-backdrop" onClick={onClose} role="dialog" aria-modal="true" aria-label={role.title}>
      <div className="modal-panel" onClick={(e) => e.stopPropagation()}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 10 }}>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11.5, color: 'var(--accent-blue)' }}>
            {role.department} · {role.location}
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            style={{ background: 'none', border: 'none', color: 'var(--text-muted)', padding: 4 }}
          >
            <X size={18} />
          </button>
        </div>
        <h3 className="h2-editorial" style={{ fontSize: 21, marginBottom: 12 }}>
          {role.title}
        </h3>
        <p className="prose-muted" style={{ fontSize: 14 }}>
          {role.summary}
        </p>
        <p style={{ fontSize: 13, color: 'var(--text-muted)' }}>
          Compensation includes competitive Istanbul / EMEA base salary, meaningful equity, and
          unrestricted access to internal compute clusters.
        </p>
        <div className="btn-row">
          <button
            type="button"
            className="btn-primary"
            onClick={() => {
              onClose();
              onApply();
            }}
          >
            Apply / Introduce yourself
          </button>
          <button type="button" className="btn-secondary" onClick={onClose}>
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

const inputStyle: React.CSSProperties = {
  border: '1px solid var(--border-subtle)',
  borderRadius: 'var(--radius-sm)',
  padding: '8px 10px',
  fontSize: 13.5,
  fontFamily: 'var(--font-sans)',
  outline: 'none',
  background: '#ffffff',
  color: 'var(--text-primary)',
};
