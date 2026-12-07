import React, { useEffect, useState } from 'react';
import { ArrowRight } from 'lucide-react';

interface PartitionCell {
  partition: 'P-ALPHA' | 'P-BETA' | 'P-GAMMA' | 'IDLE';
  bandwidth: string;
}

const NODE_LABELS = ['N01', 'N02', 'N03', 'N04', 'N05', 'N06', 'N07', 'N08'];
const WEEK_LABELS = ['Wk 2', 'Wk 3', 'Wk 4', 'Wk 5', 'Wk 6', 'Wk 7', 'Wk 8', 'Wk 9', 'Wk 10', 'Wk 11', 'Wk 12'];

function buildMatrix(phase: number): PartitionCell[][] {
  return NODE_LABELS.map((_, r) =>
    WEEK_LABELS.map((__, c) => {
      const shifted = (c + phase) % 11;
      if (r <= 2 && shifted >= 0 && shifted <= 7) {
        return { partition: 'P-ALPHA', bandwidth: '400 Gbps NDR' };
      }
      if (r === 3 && shifted >= 2 && shifted <= 7) {
        return { partition: 'P-ALPHA', bandwidth: '400 Gbps NDR' };
      }
      if (r >= 4 && r <= 6 && shifted >= 3 && shifted <= 9) {
        return { partition: 'P-BETA', bandwidth: '400 Gbps Quantum-2' };
      }
      if (r === 7 && shifted >= 1 && shifted <= 5) {
        return { partition: 'P-GAMMA', bandwidth: '200 Gbps RoCE/IB' };
      }
      return { partition: 'IDLE', bandwidth: 'Unassigned' };
    })
  );
}

const PARTITION_STYLES: Record<PartitionCell['partition'], { bg: string; border: string; label: string }> = {
  'P-ALPHA': {
    bg: '#2563EB',
    border: '#1D4ED8',
    label: 'partition-kumru-pretrain (ist-east)',
  },
  'P-BETA': {
    bg: '#93B4F8',
    border: '#6D98F7',
    label: 'partition-anatolia-vla (ist-west)',
  },
  'P-GAMMA': {
    bg: '#CBD5E1',
    border: '#94A3B8',
    label: 'partition-eval-mesh (cross-bosphorus)',
  },
  IDLE: {
    bg: '#F7F7F9',
    border: '#EAEAEF',
    label: 'Available fabric slot',
  },
};

export const InfinibandMatrix: React.FC<{ onExplore?: () => void }> = ({ onExplore }) => {
  const [phase, setPhase] = useState(0);
  const [hovered, setHovered] = useState<{
    node: string;
    week: string;
    cell: PartitionCell;
  } | null>(null);

  useEffect(() => {
    const id = window.setInterval(() => {
      setPhase((p) => (p + 1) % 11);
    }, 2600);
    return () => window.clearInterval(id);
  }, []);

  const matrix = buildMatrix(phase);

  return (
    <section id="infiniband" style={{ borderBottom: '1px solid var(--border-hairline)', position: 'relative' }}>
      <div className="section-block no-border-bottom" style={{ paddingBottom: 32 }}>
        <div className="section-tag">InfiniBand</div>

        <h2 className="h2-editorial">
          <a href="#infiniband" className="section-heading-btn">
            Elastic InfiniBand Partitions
            <span className="anchor-hash">#</span>
          </a>
        </h2>

        <p className="prose-muted">
          Create isolated 400Gbps InfiniBand networks programmatically across our Gebze and Esenyurt
          campuses. Connect the workers in a training job, keep separate jobs hardware-isolated via
          P_Key partitioning, and add instances to the same fabric as your training run grows.
        </p>

        {/* Matrix Figure */}
        <div
          style={{
            marginTop: 24,
            border: '1px solid var(--border-hairline)',
            borderRadius: 'var(--radius-md)',
            padding: '16px 18px 14px',
            background: '#FAFAFC',
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              marginBottom: 12,
              minHeight: 20,
              fontFamily: 'var(--font-mono)',
              fontSize: 11,
              color: 'var(--text-muted)',
            }}
          >
            <span>NODES × RESERVATION TIMELINE (400G QUANTUM-2)</span>
            <span style={{ color: hovered ? 'var(--text-primary)' : 'var(--text-muted)' }}>
              {hovered
                ? `${hovered.node} · ${hovered.week} · ${PARTITION_STYLES[hovered.cell.partition].label}`
                : 'Hover cell to inspect P_Key fabric'}
            </span>
          </div>

          <div style={{ overflowX: 'auto' }}>
            <div style={{ minWidth: 520 }}>
              {matrix.map((row, rIdx) => (
                <div
                  key={NODE_LABELS[rIdx]}
                  style={{
                    display: 'grid',
                    gridTemplateColumns: '36px repeat(11, 1fr)',
                    gap: 4,
                    marginBottom: 4,
                    alignItems: 'center',
                  }}
                >
                  <span
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: 10.5,
                      color: 'var(--text-muted)',
                    }}
                  >
                    {NODE_LABELS[rIdx]}
                  </span>
                  {row.map((cell, cIdx) => {
                    const style = PARTITION_STYLES[cell.partition];
                    const isHovered =
                      hovered?.node === NODE_LABELS[rIdx] && hovered?.week === WEEK_LABELS[cIdx];
                    return (
                      <div
                        key={cIdx}
                        onMouseEnter={() =>
                          setHovered({
                            node: NODE_LABELS[rIdx],
                            week: WEEK_LABELS[cIdx],
                            cell,
                          })
                        }
                        onMouseLeave={() => setHovered(null)}
                        style={{
                          height: 18,
                          borderRadius: 2.5,
                          background: style.bg,
                          border: `1px solid ${isHovered ? '#141416' : style.border}`,
                          transition: 'background 0.45s ease, border-color 0.15s ease',
                          cursor: 'pointer',
                        }}
                      />
                    );
                  })}
                </div>
              ))}

              {/* Week Axis */}
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: '36px repeat(11, 1fr)',
                  gap: 4,
                  marginTop: 8,
                }}
              >
                <span />
                {WEEK_LABELS.map((wk) => (
                  <span
                    key={wk}
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: 10,
                      color: 'var(--text-muted)',
                      textAlign: 'center',
                    }}
                  >
                    {wk}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <button type="button" className="section-footer-link" onClick={onExplore}>
        <span>Explore InfiniBand partitions, now in public preview</span>
        <ArrowRight size={15} />
      </button>
    </section>
  );
};
