import React, { useRef, useState } from 'react';
import { Check, Copy, ArrowUpRight } from 'lucide-react';

interface TerminalLine {
  kind: 'comment' | 'cmd' | 'output' | 'accent';
  text: string;
}

const INITIAL_LINES: TerminalLine[] = [
  { kind: 'comment', text: '# Buy 32 H200 GPUs in Istanbul West for a 3-day run' },
  { kind: 'cmd', text: 'ist buy --count 32 --gpu h200 --region ist-west --duration 3d' },
  { kind: 'comment', text: '# Sell 8 idle GPUs onto the order book at $2.85/gpu/hr min' },
  { kind: 'cmd', text: 'ist sell --count 8 --min-rate 2.85' },
  { kind: 'comment', text: '# Spin up a bare-metal cluster attached to your IB partition' },
  { kind: 'cmd', text: 'ist instances create --name anatolia-run-1 --ib-partition p-alpha' },
  { kind: 'comment', text: '# SSH straight into the head node over the Bosphorus corridor' },
  { kind: 'cmd', text: 'ist instances ssh anatolia-run-1' },
];

const COMMAND_RESPONSES: Record<string, TerminalLine[]> = {
  help: [
    { kind: 'accent', text: 'ist CLI v1.8.4 — The Istanbul Compute Company' },
    { kind: 'output', text: 'Available interactive commands:' },
    { kind: 'output', text: '  ist status       Show Gebze (ist-east) & Esenyurt (ist-west) health' },
    { kind: 'output', text: '  ist market       Inspect live H200 / B300 spot & forward order book' },
    { kind: 'output', text: '  ist buy          Simulate buying 16x H200 GPUs for 48h' },
    { kind: 'output', text: '  ist sell         Simulate listing 4 idle GPUs on the resale book' },
    { kind: 'output', text: '  clear            Reset terminal to default example' },
  ],
  'ist status': [
    { kind: 'accent', text: '● All Istanbul Compute systems normal (UTC+3)' },
    { kind: 'output', text: '  ist-east (Gebze-1)     24 MW Liquid   B300/GB300   98.4% fabric healthy' },
    { kind: 'output', text: '  ist-west (Esenyurt-1)  12 MW Hybrid   H200/H100    100% fabric healthy' },
    { kind: 'output', text: '  bosphorus-dwdm-ring    0.31ms RTT     Frankfurt: 17.4ms | Riyadh: 21.8ms' },
  ],
  'ist market': [
    { kind: 'accent', text: 'Order Book Snapshot (USD / GPU / hr · $0 egress)' },
    { kind: 'output', text: '  SKU             SPOT BID    30D RESERVE   AVAILABLE' },
    { kind: 'output', text: '  h200-sxm-141g   $2.42/hr    $2.95/hr      192 GPUs (ist-west)' },
    { kind: 'output', text: '  b300-hgx        $4.15/hr    $4.60/hr       64 GPUs (ist-east)' },
    { kind: 'output', text: '  gb300-nvl72     $4.85/hr    $5.10/hr       72 GPUs (ist-east)' },
  ],
  'ist buy': [
    { kind: 'accent', text: 'Matched contract #IST-90412: 16× H200 SXM (ist-west, 48h)' },
    { kind: 'output', text: '  Cleared rate: $2.58/gpu/hr · IB Partition: auto-pkey-0x41a' },
    { kind: 'output', text: '  Provisioning nodes... ready in 41s. Run: ist instances ssh node-01' },
  ],
  'ist sell': [
    { kind: 'accent', text: 'Listed ask #IST-ASK-771: 4× H200 SXM @ min $2.85/gpu/hr' },
    { kind: 'output', text: '  Matched 4× GPUs with burst buyer at $3.40/gpu/hr (+19% above reserve).' },
  ],
};

export const CliTerminal: React.FC<{ onOpenDocs: () => void }> = ({ onOpenDocs }) => {
  const [lines, setLines] = useState<TerminalLine[]>(INITIAL_LINES);
  const [input, setInput] = useState('');
  const [focused, setFocused] = useState(false);
  const [copied, setCopied] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const installCommand = 'curl -fsSL https://istcompute.com/install.sh | sh';

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(installCommand);
    } catch {
      // Fallback ignored in restricted clipboard contexts
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };

  const handleRun = (e: React.FormEvent) => {
    e.preventDefault();
    const raw = input.trim();
    if (!raw) return;

    if (raw === 'clear') {
      setLines(INITIAL_LINES);
      setInput('');
      return;
    }

    const normalized = raw.toLowerCase();
    const matchKey = Object.keys(COMMAND_RESPONSES).find(
      (k) => normalized === k || normalized.startsWith(`${k} `)
    );

    const response: TerminalLine[] = matchKey
      ? COMMAND_RESPONSES[matchKey]
      : [
          {
            kind: 'output',
            text: `ist: simulated shell — try "help", "ist status", "ist market", "ist buy", or "ist sell"`,
          },
        ];

    setLines((prev) => [...prev, { kind: 'cmd', text: raw }, ...response]);
    setInput('');
  };

  return (
    <section id="cli" className="section-block">
      <div className="section-tag">CLI</div>

      <h2 className="h2-editorial">
        <a href="#cli" className="section-heading-btn">
          A simple but powerful CLI
          <span className="anchor-hash">#</span>
        </a>
      </h2>

      <p className="prose-muted">
        No dashboards to learn. Install <code style={{ fontFamily: 'var(--font-mono)' }}>ist</code>,
        log in, and buy or resell GPU capacity right from the terminal. Plain commands you can
        script and automate. (Click the terminal below to try <code style={{ fontFamily: 'var(--font-mono)' }}>help</code> or{' '}
        <code style={{ fontFamily: 'var(--font-mono)' }}>ist market</code>.)
      </p>

      <div
        className={`terminal-card ${focused ? 'focused' : ''}`}
        style={{ marginTop: 22 }}
        onClick={() => inputRef.current?.focus()}
      >
        <div className="terminal-titlebar">
          <div className="traffic-lights">
            <span className="traffic-light" style={{ background: '#FF5F56' }} />
            <span className="traffic-light" style={{ background: '#FFBD2E' }} />
            <span className="traffic-light" style={{ background: '#27C93F' }} />
          </div>
          <span
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: 11,
              color: 'var(--text-muted)',
            }}
          >
            bosphorus-cluster — -zsh — 80×24
          </span>
          <span style={{ width: 42 }} />
        </div>

        <div className="terminal-body" role="textbox" aria-label="Interactive ist CLI example">
          {lines.map((line, idx) => (
            <div
              key={idx}
              style={{
                color:
                  line.kind === 'comment'
                    ? '#8A8A93'
                    : line.kind === 'accent'
                    ? '#2563EB'
                    : line.kind === 'output'
                    ? '#52525B'
                    : '#141416',
                marginBottom: line.kind === 'cmd' ? 6 : 2,
                whiteSpace: 'pre-wrap',
                wordBreak: 'break-word',
              }}
            >
              {line.kind === 'cmd' ? (
                <>
                  <span style={{ color: '#2563EB', marginRight: 8 }}>$</span>
                  {line.text}
                </>
              ) : (
                line.text
              )}
            </div>
          ))}

          <form
            onSubmit={handleRun}
            style={{
              display: 'flex',
              alignItems: 'center',
              marginTop: 8,
            }}
          >
            <span style={{ color: '#2563EB', marginRight: 8 }}>$</span>
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onFocus={() => setFocused(true)}
              onBlur={() => setFocused(false)}
              placeholder='Try "ist market" or "help"...'
              aria-label="Run simulated ist CLI command"
              style={{
                flex: 1,
                border: 'none',
                outline: 'none',
                background: 'transparent',
                fontFamily: 'var(--font-mono)',
                fontSize: 12.5,
                color: 'var(--text-primary)',
              }}
            />
          </form>
        </div>
      </div>

      <div className="cli-split-actions">
        <button type="button" className="cli-action-card" onClick={handleCopy}>
          <span>{copied ? 'Copied install command' : 'Copy install command'}</span>
          {copied ? <Check size={15} color="#15803D" /> : <Copy size={15} color="#71717A" />}
        </button>

        <button type="button" className="cli-action-card" onClick={onOpenDocs}>
          <span>Read the docs</span>
          <ArrowUpRight size={15} color="#71717A" />
        </button>
      </div>
    </section>
  );
};
