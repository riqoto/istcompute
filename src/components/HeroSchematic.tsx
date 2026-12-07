import React, { useEffect, useRef } from 'react';

interface TrackConfig {
  id: string;
}

interface CubicCurve {
  p0: [number, number];
  p1: [number, number];
  p2: [number, number];
  p3: [number, number];
}

const TRACKS: TrackConfig[] = Array.from({ length: 18 }, (_, i) => ({
  id: String(i + 1).padStart(2, '0'),
}));

// Coordinates strictly aligned to center-column width (0 = left hairline, 780 = right hairline)
const COL_W = 780;
const RACK_TOP = 20;
const ROW_H = 14.5;
const RACK_X = 24;
const RACK_W = 266;
const TRACK_X = 326;
const TRACK_W = 434;
const PORT_X = 770;
const SVG_H = RACK_TOP + TRACKS.length * ROW_H + 2; // 283

function rowCenterY(idx: number): number {
  return RACK_TOP + 1 + idx * ROW_H + ROW_H / 2;
}

// 5 left incoming curves emerging cleanly out of white fade right before the left hairline (x = -165 -> 0, 264)
// Lanes 0, 2, 4 carry the 3 separated incoming packet streams; lanes 1, 3 are quiet spacer lines
const LEFT_CURVES: CubicCurve[] = [
  { p0: [-165, 206], p1: [-110, 206], p2: [-55, 234], p3: [0, 264] },
  { p0: [-165, 222], p1: [-105, 222], p2: [-52, 242], p3: [0, 264] },
  { p0: [-165, 238], p1: [-100, 238], p2: [-48, 250], p3: [0, 264] },
  { p0: [-165, 254], p1: [-95, 255], p2: [-45, 258], p3: [0, 264] },
  { p0: [-165, 272], p1: [-90, 272], p2: [-42, 268], p3: [0, 264] },
];

// Outgoing cubic curve for each row 0..17 starting strictly at port (PORT_X + 3.5, rowCenterY(idx))
const RIGHT_CURVES: CubicCurve[] = TRACKS.map((_, idx) => {
  const startY = rowCenterY(idx);
  const midY =
    idx % 3 === 0
      ? Math.max(18, startY - 26)
      : idx % 3 === 1
      ? startY + 14
      : Math.min(270, startY + 34);
  const endY = idx % 2 === 0 ? Math.max(12, midY - 10) : Math.min(276, midY + 14);
  return {
    p0: [PORT_X + 3.5, startY],
    p1: [PORT_X + 85, startY],
    p2: [PORT_X + 185, midY],
    p3: [COL_W + 275, endY],
  };
});

function curveToD(c: CubicCurve): string {
  return `M ${c.p0[0]} ${c.p0[1]} C ${c.p1[0]} ${c.p1[1]}, ${c.p2[0]} ${c.p2[1]}, ${c.p3[0]} ${c.p3[1]}`;
}

function evalCubic(c: CubicCurve, t: number): [number, number] {
  const mt = 1 - t;
  const mt2 = mt * mt;
  const t2 = t * t;
  const a = mt2 * mt;
  const b = 3 * mt2 * t;
  const d = 3 * mt * t2;
  const e = t2 * t;
  return [
    a * c.p0[0] + b * c.p1[0] + d * c.p2[0] + e * c.p3[0],
    a * c.p0[1] + b * c.p1[1] + d * c.p2[1] + e * c.p3[1],
  ];
}

// 9 synchronized packets across 9.0s cycle:
// - 3 separated incoming streams on left lanes (0, 2, 4)
// - Routed strictly into distinct rows within 01-14 (0..13), emphasizing 01-11 two-block 4x4 processing
// - Exits strictly onto matching right curve for that exact row
const PACKETS = [
  { leftLane: 0, row: 2, offset: 0 / 9 },   // Track 03
  { leftLane: 2, row: 4, offset: 1 / 9 },   // Track 05
  { leftLane: 4, row: 5, offset: 2 / 9 },   // Track 06
  { leftLane: 0, row: 7, offset: 3 / 9 },   // Track 08
  { leftLane: 2, row: 9, offset: 4 / 9 },   // Track 10
  { leftLane: 4, row: 0, offset: 5 / 9 },   // Track 01
  { leftLane: 0, row: 1, offset: 6 / 9 },   // Track 02
  { leftLane: 2, row: 10, offset: 7 / 9 },  // Track 11
  { leftLane: 4, row: 12, offset: 8 / 9 },  // Track 13
];

export const HeroSchematic: React.FC = () => {
  const dotRefs = useRef<(SVGCircleElement | null)[]>([]);
  const rightPathRefs = useRef<(SVGPathElement | null)[]>([]);
  const leftPathRefs = useRef<(SVGPathElement | null)[]>([]);
  const portRefs = useRef<(SVGCircleElement | null)[]>([]);
  const trackBarRefs = useRef<(SVGRectElement | null)[]>([]);
  const trackWaveRefs = useRef<(SVGPathElement | null)[]>([]);
  const trackLabelRefs = useRef<(SVGTextElement | null)[]>([]);
  const rackPinRefs = useRef<(SVGCircleElement | null)[]>([]);
  const bayRefs = useRef<(SVGRectElement | null)[][]>(
    Array.from({ length: TRACKS.length }, () => [])
  );

  useEffect(() => {
    let rafId = 0;
    const startTime = performance.now();
    const cycleMs = 9000;
    // Stage windows in ms within the 9000ms lifecycle:
    // 0..2400ms   : Left incoming curve -> Substation node
    // 2400..3300ms: Server bay step-by-step processing (Block 1: 4x150ms = 600ms, Block 2: 4x75ms = 300ms)
    // 3300..6200ms: Center track active transmission -> Port
    // 6200..9000ms: Right outgoing curve (active blue while dot is running)
    const T_LEFT_END = 2400;
    const T_PROC_END = 3300;
    const T_TRACK_END = 6200;

    const tick = (now: number) => {
      const elapsedMs = now - startTime;
      const activeRightRows = new Set<number>();
      const activeLeftLanes = new Set<number>();
      const activeTrackRows = new Set<number>();
      // Track active step index per row during server processing (-1 if idle)
      const rowStepState = new Map<number, number>();

      PACKETS.forEach((pkt, idx) => {
        const dotEl = dotRefs.current[idx];
        if (!dotEl) return;

        const uMs = (elapsedMs + pkt.offset * cycleMs) % cycleMs;
        let x = 0;
        let y = 0;
        let opacity = 1;
        let fill = '#2563EB';
        let radius = 2.5;

        if (uMs < T_LEFT_END) {
          // Stage 1: Left incoming curve -> Substation node (0, 264)
          const s = uMs / T_LEFT_END;
          const [cx, cy] = evalCubic(LEFT_CURVES[pkt.leftLane], s);
          x = cx;
          y = cy;
          activeLeftLanes.add(pkt.leftLane);
          fill = '#2563EB';
          radius = 2.4;
          opacity = s < 0.16 ? s / 0.16 : s > 0.92 ? Math.max(0.25, (1 - s) / 0.08) : 1;
        } else if (uMs < T_PROC_END) {
          // Stage 2: Server section step-by-step process inside row pkt.row
          // First block (bays 0..3): 150ms per bay (0..600ms)
          // Second block (bays 4..7): 75ms per bay (600..900ms)
          const localMs = uMs - T_LEFT_END;
          const step =
            localMs < 600
              ? Math.floor(localMs / 150) // 0, 1, 2, 3
              : 4 + Math.min(3, Math.floor((localMs - 600) / 75)); // 4, 5, 6, 7
          rowStepState.set(pkt.row, step);
          if (localMs > 720) {
            activeTrackRows.add(pkt.row);
          }
          // Dot is being processed inside the server bays, so hide floating dot until it enters track
          opacity = 0;
        } else if (uMs < T_TRACK_END) {
          // Stage 3: Active center track pkt.row -> Port pkt.row
          const s = (uMs - T_PROC_END) / (T_TRACK_END - T_PROC_END);
          x = TRACK_X + s * (PORT_X - TRACK_X);
          y = rowCenterY(pkt.row);
          activeTrackRows.add(pkt.row);
          fill = '#FFFFFF';
          radius = 2.6;
          opacity = 1;
        } else {
          // Stage 4: Strictly aligned outgoing right curve pkt.row
          const s = (uMs - T_TRACK_END) / (cycleMs - T_TRACK_END);
          const [cx, cy] = evalCubic(RIGHT_CURVES[pkt.row], s);
          x = cx;
          y = cy;
          activeRightRows.add(pkt.row);
          fill = '#2563EB';
          radius = 2.6;
          opacity = s > 0.78 ? Math.max(0, (1 - s) / 0.22) : 1;
        }

        dotEl.setAttribute('cx', x.toFixed(2));
        dotEl.setAttribute('cy', y.toFixed(2));
        dotEl.setAttribute('r', String(radius));
        dotEl.setAttribute('fill', fill);
        dotEl.setAttribute('opacity', opacity.toFixed(3));
      });

      // Update server bays, center tracks, ports, and right curves dynamically
      TRACKS.forEach((_, rIdx) => {
        const isTrackActive = activeTrackRows.has(rIdx);
        const isRightActive = activeRightRows.has(rIdx);
        const procStep = rowStepState.get(rIdx) ?? -1;

        // 1) Server bays for row rIdx (step-by-step 150ms block 1 -> 75ms block 2)
        const bays = bayRefs.current[rIdx];
        if (bays) {
          bays.forEach((bayEl, bIdx) => {
            if (!bayEl) return;
            if (procStep >= 0) {
              if (bIdx === procStep) {
                // Currently executing bay
                bayEl.setAttribute('fill', '#2563EB');
                bayEl.setAttribute('stroke', '#1D4ED8');
              } else if (bIdx < procStep) {
                // Completed bay in this process sweep
                bayEl.setAttribute('fill', '#93B4F8');
                bayEl.setAttribute('stroke', '#6D98F7');
              } else {
                bayEl.setAttribute('fill', 'none');
                bayEl.setAttribute('stroke', '#A1A1AA');
              }
            } else {
              bayEl.setAttribute('fill', 'none');
              bayEl.setAttribute('stroke', '#A1A1AA');
            }
          });
        }

        // Rack telemetry pin
        const pinEl = rackPinRefs.current[rIdx];
        if (pinEl) {
          pinEl.setAttribute('fill', procStep >= 0 || isTrackActive ? '#2563EB' : '#D4D4D8');
        }

        // 2) Dynamic center track bar (blue when active, hatched gray when inactive)
        const barEl = trackBarRefs.current[rIdx];
        const waveEl = trackWaveRefs.current[rIdx];
        const labelEl = trackLabelRefs.current[rIdx];
        if (barEl) {
          barEl.setAttribute('fill', isTrackActive ? '#95B5FA' : 'url(#hatchedTrackIst)');
          barEl.setAttribute('stroke', isTrackActive ? '#6D98F7' : '#E6E6EA');
        }
        if (waveEl) {
          waveEl.setAttribute(
            'stroke',
            isTrackActive ? 'rgba(255,255,255,0.55)' : '#E4E4E8'
          );
        }
        if (labelEl) {
          labelEl.setAttribute('fill', isTrackActive || procStep >= 0 ? '#141416' : '#A1A1AA');
        }

        // 3) Port & Right outgoing curve (blue while dot is running on it, gray otherwise)
        const pathEl = rightPathRefs.current[rIdx];
        const portEl = portRefs.current[rIdx];
        if (pathEl) {
          pathEl.setAttribute('stroke', isRightActive ? '#2563EB' : '#DCDCE0');
          pathEl.setAttribute('stroke-width', isRightActive ? '1.3' : '0.85');
        }
        if (portEl) {
          portEl.setAttribute('stroke', isRightActive || isTrackActive ? '#2563EB' : '#D4D4D8');
        }
      });

      // Left incoming curves subtle highlight
      LEFT_CURVES.forEach((_, lIdx) => {
        const lPathEl = leftPathRefs.current[lIdx];
        if (!lPathEl) return;
        const isActive = activeLeftLanes.has(lIdx);
        lPathEl.setAttribute('stroke', isActive ? '#93B4F8' : '#DCDCE1');
        lPathEl.setAttribute('stroke-width', isActive ? '1.15' : '0.9');
      });

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, []);

  return (
    <div
      className="hero-schematic-wrap"
      style={{
        position: 'relative',
        marginTop: 28,
        width: '100%',
        overflow: 'visible',
      }}
    >
      <style>{`
        @media (max-width: 960px) {
          .hero-schematic-wrap {
            overflow: hidden !important;
            padding: 0 12px;
          }
          .schematic-edge-fade {
            display: none !important;
          }
        }
      `}</style>

      {/* Smooth White Edge Transitions on right edge & behind left nav rail */}
      <div
        className="schematic-edge-fade"
        aria-hidden="true"
        style={{
          position: 'fixed',
          top: 0,
          bottom: 0,
          right: 0,
          width: '140px',
          background: 'linear-gradient(to left, #FFFFFF 18%, rgba(255,255,255,0) 100%)',
          pointerEvents: 'none',
          zIndex: 15,
        }}
      />

      <svg
        viewBox={`0 0 ${COL_W} ${SVG_H}`}
        width="100%"
        style={{ display: 'block', overflow: 'visible' }}
        aria-label="Istanbul Compute 18-node GPU cluster and synchronized Bosphorus optical packet flow"
      >
        <defs>
          <pattern
            id="hatchedTrackIst"
            width="6"
            height="6"
            patternTransform="rotate(45 0 0)"
            patternUnits="userSpaceOnUse"
          >
            <rect width="6" height="6" fill="#F7F7F9" />
            <line x1="0" y1="0" x2="0" y2="6" stroke="#E4E4E9" strokeWidth="1.35" />
          </pattern>

          {/* Horizontal 0% -> 100% -> 0% white fade mask for both left incoming & right outgoing bleeds */}
          <linearGradient id="bleedAlphaGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#000000" stopOpacity="1" />
            <stop offset="10%" stopColor="#FFFFFF" stopOpacity="1" />
            <stop offset="82%" stopColor="#FFFFFF" stopOpacity="1" />
            <stop offset="100%" stopColor="#000000" stopOpacity="1" />
          </linearGradient>
          <mask id="bleedFadeMask" maskUnits="userSpaceOnUse" x="-165" y="0" width="1225" height={SVG_H}>
            <rect x="-165" y="0" width="1225" height={SVG_H} fill="url(#bleedAlphaGrad)" />
          </mask>
        </defs>

        <g mask="url(#bleedFadeMask)">
          {/* Left incoming curves fading in cleanly right before the left hairline (never over nav links) */}
          <g fill="none">
            {LEFT_CURVES.map((curve, idx) => (
              <path
                key={idx}
                ref={(el) => {
                  leftPathRefs.current[idx] = el;
                }}
                d={curveToD(curve)}
                stroke="#DCDCE1"
                strokeWidth="0.9"
              />
            ))}
          </g>

          {/* Outgoing InfiniBand / Fiber splines (gray when idle, blue when dot is running on them) */}
          <g fill="none">
            {RIGHT_CURVES.map((curve, idx) => (
              <path
                key={idx}
                ref={(el) => {
                  rightPathRefs.current[idx] = el;
                }}
                d={curveToD(curve)}
                stroke="#DCDCE0"
                strokeWidth="0.85"
              />
            ))}
          </g>

          {/* Vertical dashed cross-connect indicators in the right margin */}
          <g stroke="#DCDCE0" strokeWidth="0.9" strokeDasharray="3 3">
            <line x1="855" y1="48" x2="855" y2="245" />
            <line x1="935" y1="30" x2="935" y2="262" />
          </g>
        </g>

        {/* Substation / Grounding Node centered right on the left hairline (x = 0) */}
        <circle cx="0" cy="264" r="6" fill="#FFFFFF" stroke="#A1A1AA" strokeWidth="1.2" />
        <path d="M -3.5 264 Q -1.8 261.2 0 264 T 3.5 264" stroke="#71717A" strokeWidth="1.1" fill="none" />
        <line x1="6" y1="264" x2={RACK_X} y2="264" stroke="#A1A1AA" strokeWidth="1" />

        {/* Server Rack Top Perspective Cap with Vertical Cooling Louvers */}
        <path
          d={`M ${RACK_X + 10} 6 L ${RACK_X + RACK_W - 10} 6 L ${RACK_X + RACK_W} ${RACK_TOP} L ${RACK_X} ${RACK_TOP} Z`}
          fill="#F5F5F7"
          stroke="#A1A1AA"
          strokeWidth="1"
        />
        {Array.from({ length: 42 }).map((_, i) => {
          const lx = RACK_X + 14 + i * 5.8;
          return (
            <line
              key={i}
              x1={lx}
              y1={8}
              x2={lx - 1.5}
              y2={RACK_TOP - 1}
              stroke="#D4D4D8"
              strokeWidth="0.8"
            />
          );
        })}

        {/* Rack Main Chassis Frame sitting flush at bottom */}
        <rect
          x={RACK_X}
          y={RACK_TOP}
          width={RACK_W}
          height={TRACKS.length * ROW_H + 2}
          fill="#FAFAFC"
          stroke="#9CA3AF"
          strokeWidth="1.1"
        />

        {TRACKS.map((t, idx) => {
          const y = RACK_TOP + 1 + idx * ROW_H;
          const isDenseRow = idx >= 11;
          const slotCount = isDenseRow ? 7 : 8;
          return (
            <g key={t.id}>
              {/* Server Blade Faceplate */}
              <rect
                x={RACK_X + 3}
                y={y + 1}
                width={RACK_W - 6}
                height={ROW_H - 2}
                rx="1"
                fill="#F8F8FA"
                stroke="#B4B4BC"
                strokeWidth="0.8"
              />

              {/* Left & right rack mounting ear handles */}
              <path
                d={`M ${RACK_X} ${y + 3} H ${RACK_X - 8} V ${y + ROW_H - 3} H ${RACK_X}`}
                fill="none"
                stroke="#9CA3AF"
                strokeWidth="1"
              />
              <path
                d={`M ${RACK_X + RACK_W} ${y + 3} H ${RACK_X + RACK_W + 8} V ${y + ROW_H - 3} H ${RACK_X + RACK_W}`}
                fill="none"
                stroke="#9CA3AF"
                strokeWidth="1"
              />

              {/* Drive / GPU SXM Bays (Two 4x4 blocks on 01-11, 7 bays on 12-18) */}
              {Array.from({ length: slotCount }).map((_, bayIdx) => {
                const isRightCluster = !isDenseRow && bayIdx >= 4;
                const bx = isDenseRow
                  ? RACK_X + 14 + bayIdx * 21
                  : RACK_X + 14 + bayIdx * 18 + (isRightCluster ? 76 : 0);
                const bw = isDenseRow ? 16 : 12;

                return (
                  <rect
                    key={bayIdx}
                    ref={(el) => {
                      bayRefs.current[idx][bayIdx] = el;
                    }}
                    x={bx}
                    y={y + 4}
                    width={bw}
                    height={5.5}
                    rx="1"
                    fill="none"
                    stroke="#A1A1AA"
                    strokeWidth="0.85"
                  />
                );
              })}

              {/* Small telemetry pin */}
              <circle
                ref={(el) => {
                  rackPinRefs.current[idx] = el;
                }}
                cx={RACK_X + rackPinOffset(RACK_W)}
                cy={y + ROW_H / 2}
                r="1.3"
                fill="#D4D4D8"
              />

              {/* Track Index Label 01..18 */}
              <text
                ref={(el) => {
                  trackLabelRefs.current[idx] = el;
                }}
                x={RACK_X + RACK_W + 17}
                y={y + 10}
                fontSize="8.5"
                fontFamily="var(--font-mono)"
                fill="#A1A1AA"
              >
                {t.id}
              </text>

              {/* Dynamic Allocation Bar (blue while row active, hatched gray when idle) */}
              <rect
                ref={(el) => {
                  trackBarRefs.current[idx] = el;
                }}
                x={TRACK_X}
                y={y + 1.5}
                width={TRACK_W}
                height={ROW_H - 3}
                rx="1.5"
                fill="url(#hatchedTrackIst)"
                stroke="#E6E6EA"
                strokeWidth="0.7"
                style={{ transition: 'fill 0.22s ease, stroke 0.22s ease' }}
              />

              {/* Subtle dashed wave line inside track */}
              <path
                ref={(el) => {
                  trackWaveRefs.current[idx] = el;
                }}
                d={`M ${TRACK_X + 4} ${y + ROW_H / 2} Q ${TRACK_X + TRACK_W * 0.28} ${
                  y + (idx % 2 === 0 ? 3.5 : rowOffset(ROW_H))
                }, ${TRACK_X + TRACK_W * 0.55} ${y + ROW_H / 2} T ${TRACK_X + TRACK_W - 4} ${
                  y + ROW_H / 2
                }`}
                fill="none"
                stroke="#E4E4E8"
                strokeWidth="0.7"
                strokeDasharray="2 2"
              />

              {/* Port connector circle right against right hairline */}
              <circle
                ref={(el) => {
                  portRefs.current[idx] = el;
                }}
                cx={PORT_X}
                cy={y + ROW_H / 2}
                r="3.2"
                fill="#FFFFFF"
                stroke="#D4D4D8"
                strokeWidth="1"
              />
            </g>
          );
        })}

        {/* Synchronized animated packet dots traveling left -> server bay process -> track -> right curve */}
        <g mask="url(#bleedFadeMask)">
          {PACKETS.map((_, idx) => (
            <circle
              key={idx}
              ref={(el) => {
                dotRefs.current[idx] = el;
              }}
              cx="-165"
              cy="264"
              r="2.5"
              fill="#2563EB"
              opacity="0"
            />
          ))}
        </g>
      </svg>
    </div>
  );
};

function rackPinOffset(rackW: number): number {
  return rackW - 14;
}

function rowOffset(rowH: number): number {
  return rowH - 3.5;
}
