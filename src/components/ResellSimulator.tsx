import React, { useEffect, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';

interface WeekSlice {
  week: string;
  usedPct: number;
  resoldPct: number;
  burstPct: number;
  realizedRate: number;
  tierLabel: string;
}

const WEEKLY_DATA: WeekSlice[] = [
  { week: 'Wk 1', usedPct: 68, resoldPct: 24, burstPct: 8, realizedRate: 3.45, tierLabel: 'Burst 1.5x' },
  { week: 'Wk 2', usedPct: 52, resoldPct: 30, burstPct: 18, realizedRate: 4.29, tierLabel: 'Burst 1.5x' },
  { week: 'Wk 3', usedPct: 84, resoldPct: 12, burstPct: 0, realizedRate: 2.85, tierLabel: 'Spot 0.95x' },
  { week: 'Wk 4', usedPct: 40, resoldPct: 28, burstPct: 24, realizedRate: 4.86, tierLabel: 'Burst 2.2x' },
  { week: 'Wk 5', usedPct: 76, resoldPct: 18, burstPct: 6, realizedRate: 3.60, tierLabel: 'Burst 1.2x' },
  { week: 'Wk 6', usedPct: 35, resoldPct: 42, burstPct: 15, realizedRate: 2.25, tierLabel: 'Spot 0.75x' },
  { week: 'Wk 7', usedPct: 60, resoldPct: 22, burstPct: 18, realizedRate: 4.14, tierLabel: 'Burst 1.5x' },
  { week: 'Wk 8', usedPct: 28, resoldPct: 38, burstPct: 34, realizedRate: 5.40, tierLabel: 'Burst 4.5x' },
  { week: 'Wk 9', usedPct: 72, resoldPct: 20, burstPct: 4, realizedRate: 3.15, tierLabel: 'Burst 1.05x' },
  { week: 'Wk 10', usedPct: 48, resoldPct: 34, burstPct: 14, realizedRate: 3.90, tierLabel: 'Burst 1.3x' },
  { week: 'Wk 11', usedPct: 90, resoldPct: 10, burstPct: 0, realizedRate: 2.70, tierLabel: 'Spot 0.9x' },
  { week: 'Wk 12', usedPct: 42, resoldPct: 32, burstPct: 26, realizedRate: 4.56, tierLabel: 'Burst 1.5x' },
];

const RESERVED_RATE = 3.0;

export const ResellSimulator: React.FC<{ onOpenOrderBook?: () => void }> = ({ onOpenOrderBook }) => {
  const [activeIdx, setActiveIdx] = useState(1);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;
    const timer = window.setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % WEEKLY_DATA.length);
    }, 2400);
    return () => window.clearInterval(timer);
  }, [isPaused]);

  const current = WEEKLY_DATA[activeIdx];
  const deltaPct = Math.round(((current.realizedRate - RESERVED_RATE) / RESERVED_RATE) * 100);
  const isUp = deltaPct >= 0;

  // Dynamic ledger numbers anchored to active frame
  const baseReserved = 302400;
  const resaleRevenue = Math.round(138200 + activeIdx * 920 + (current.burstPct * 340));
  const burst15 = Math.round(resaleRevenue * 0.48);
  const burst45 = Math.round(resaleRevenue * 0.31);
  const spot05 = resaleRevenue - burst15 - burst45;
  const netEffective = ((baseReserved - resaleRevenue) / (302400 / 3.0)).toFixed(2);

  return (
    <section id="resell" className="section-block resell-layout">
      <div className="section-tag">Resell</div>

      <h2 className="h2-editorial">
        <a href="#resell" className="section-heading-btn">
          Sell back compute you don&apos;t use
          <span className="anchor-hash">#</span>
        </a>
      </h2>

      <p className="prose-muted">
        Reserve the compute you need and resell what you don&apos;t, so idle GPUs become revenue
        instead of sunk cost. Our scheduler allows tenants across Istanbul to sell back unused
        cluster hours directly onto the physical order book.
      </p>

      {/* Price Readout Bar */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: 16,
          marginTop: 26,
          marginBottom: 14,
          paddingBottom: 12,
          borderBottom: '1px solid var(--border-hairline)',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 28, flexWrap: 'wrap' }}>
          <div>
            <div style={{ fontSize: 11.5, color: 'var(--text-muted)', marginBottom: 3 }}>
              Realized price ({current.week})
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <span
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: 15,
                  fontWeight: 500,
                  color: 'var(--text-primary)',
                }}
              >
                ${current.realizedRate.toFixed(2)}/gpu/hr
              </span>
              <span
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: 11,
                  fontWeight: 500,
                  padding: '2px 6px',
                  borderRadius: 4,
                  background: isUp ? 'var(--badge-up-bg)' : 'var(--badge-down-bg)',
                  color: isUp ? 'var(--badge-up-text)' : 'var(--badge-down-text)',
                }}
              >
                {isUp ? '▲' : '▼'} {Math.abs(deltaPct)}%
              </span>
            </div>
          </div>

          <div>
            <div style={{ fontSize: 11.5, color: 'var(--text-muted)', marginBottom: 3 }}>
              Reserved price
            </div>
            <div
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: 15,
                color: 'var(--text-secondary)',
              }}
            >
              ${RESERVED_RATE.toFixed(2)}/gpu/hr
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setIsPaused((p) => !p)}
          style={{
            background: 'var(--bg-surface)',
            border: '1px solid var(--border-hairline)',
            borderRadius: 4,
            padding: '4px 9px',
            fontFamily: 'var(--font-mono)',
            fontSize: 11,
            color: 'var(--text-secondary)',
          }}
        >
          {isPaused ? 'Resume live' : 'Pause cycle'}
        </button>
      </div>

      {/* 12-week Stacked GPU Matrix */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(12, 1fr)',
          gap: 7,
          alignItems: 'end',
          height: 176,
          padding: '12px 0 4px',
        }}
        role="group"
        aria-label="12-week GPU utilization and resale matrix"
      >
        {WEEKLY_DATA.map((w, idx) => {
          const isActive = idx === activeIdx;
          const idlePct = Math.max(0, 100 - w.usedPct - w.resoldPct - w.burstPct);
          return (
            <button
              key={w.week}
              type="button"
              onClick={() => {
                setActiveIdx(idx);
                setIsPaused(true);
              }}
              title={`${w.week}: ${w.usedPct}% used, ${w.resoldPct + w.burstPct}% resold ($${w.realizedRate.toFixed(2)}/hr)`}
              style={{
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'flex-end',
                height: '100%',
                padding: 0,
                background: 'none',
                border: 'none',
                outline: 'none',
                gap: 2,
              }}
            >
              <div
                style={{
                  width: '100%',
                  height: 144,
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'flex-end',
                  borderRadius: 3,
                  overflow: 'hidden',
                  border: isActive ? '1.5px solid var(--accent-blue)' : '1px solid var(--border-hairline)',
                  transition: 'border-color 0.2s ease, transform 0.2s ease',
                  transform: isActive ? 'translateY(-2px)' : 'none',
                }}
              >
                {idlePct > 0 && (
                  <div
                    className="hatched-fill"
                    style={{ height: `${idlePct}%`, width: '100%' }}
                  />
                )}
                {w.burstPct > 0 && (
                  <div
                    style={{
                      height: `${w.burstPct}%`,
                      width: '100%',
                      background: isActive ? '#2563EB' : '#3B76F6',
                      transition: 'background 0.2s ease',
                    }}
                  />
                )}
                {w.resoldPct > 0 && (
                  <div
                    style={{
                      height: `${w.resoldPct}%`,
                      width: '100%',
                      background: isActive ? '#6D98F7' : '#93B4F8',
                      transition: 'background 0.2s ease',
                    }}
                  />
                )}
                <div
                  style={{
                    height: `${w.usedPct}%`,
                    width: '100%',
                    background: '#E4E4E7',
                  }}
                />
              </div>

              <span
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: 10,
                  color: isActive ? 'var(--text-primary)' : 'var(--text-muted)',
                  fontWeight: isActive ? 500 : 400,
                  textAlign: 'center',
                  width: '100%',
                  marginTop: 4,
                }}
              >
                {w.week.replace('Wk ', 'W')}
              </span>
            </button>
          );
        })}
      </div>

      {/* Legend */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 18,
          flexWrap: 'wrap',
          marginTop: 12,
          fontSize: 11.5,
          color: 'var(--text-muted)',
        }}
      >
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
          <span style={{ width: 9, height: 9, borderRadius: 2, background: '#E4E4E7' }} />
          Internal training
        </span>
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
          <span style={{ width: 9, height: 9, borderRadius: 2, background: '#93B4F8' }} />
          Resold
        </span>
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
          <span style={{ width: 9, height: 9, borderRadius: 2, background: '#2563EB' }} />
          Resold at 1.5x–4.5x
        </span>
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
          <span
            className="hatched-fill"
            style={{
              width: 9,
              height: 9,
              borderRadius: 2,
              border: '1px solid #DCDCE0',
            }}
          />
          Reclaimable
        </span>
      </div>

      {/* Right-Rail Telemetry Financial Breakdown */}
      <aside className="resell-right-rail" aria-label="Resale ledger breakdown">
        <div
          style={{
            fontFamily: 'var(--font-mono)',
            fontSize: 10.5,
            color: 'var(--text-muted)',
            marginBottom: 8,
            textTransform: 'uppercase',
            letterSpacing: '0.04em',
          }}
        >
          3-Month Settlement
        </div>

        <div className="resell-ledger-row">
          <span>Reserved (3 mo)</span>
          <span style={{ fontFamily: 'var(--font-mono)', color: 'var(--text-primary)' }}>
            ${baseReserved.toLocaleString()}
          </span>
        </div>

        <div className="resell-ledger-row">
          <span>Resale revenue</span>
          <span
            style={{
              fontFamily: 'var(--font-mono)',
              color: 'var(--accent-blue)',
              fontWeight: 500,
            }}
          >
            +${resaleRevenue.toLocaleString()}
          </span>
        </div>

        <div style={{ marginTop: 6 }}>
          <div className="resell-ledger-row sub">
            <span>Burst at 1.5x</span>
            <span style={{ fontFamily: 'var(--font-mono)' }}>+${burst15.toLocaleString()}</span>
          </div>
          <div className="resell-ledger-row sub">
            <span>Burst at 4.5x</span>
            <span style={{ fontFamily: 'var(--font-mono)' }}>+${burst45.toLocaleString()}</span>
          </div>
          <div className="resell-ledger-row sub">
            <span>Spot at 0.5x</span>
            <span style={{ fontFamily: 'var(--font-mono)' }}>+${spot05.toLocaleString()}</span>
          </div>
        </div>

        <div
          className="resell-ledger-row"
          style={{ marginTop: 8, borderBottom: 'none', paddingTop: 8, borderTop: '1px solid var(--border-hairline)' }}
        >
          <span style={{ fontWeight: 500, color: 'var(--text-primary)' }}>Net effective</span>
          <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 500, color: 'var(--text-primary)' }}>
            ${netEffective}/hr
          </span>
        </div>

        {onOpenOrderBook && (
          <button
            type="button"
            onClick={onOpenOrderBook}
            style={{
              marginTop: 10,
              width: '100%',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              background: 'var(--bg-surface)',
              border: '1px solid var(--border-hairline)',
              borderRadius: 4,
              padding: '6px 9px',
              fontSize: 11.5,
              color: 'var(--text-secondary)',
            }}
          >
            <span>Inspect order book</span>
            <ArrowUpRight size={13} />
          </button>
        )}
      </aside>
    </section>
  );
};
