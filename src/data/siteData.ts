export type RouteId =
  | 'home'
  | 'about'
  | 'news'
  | 'docs'
  | 'clusters-to-spec'
  | 'requirements'
  | 'faq'
  | 'status';

export interface NewsArticle {
  slug: string;
  date: string;
  title: string;
  image: string;
  category: string;
  readTime: string;
  summary: string;
  body: string[];
}

export interface OpenRole {
  id: string;
  title: string;
  department: 'Engineering' | 'Infrastructure' | 'Operations' | 'Legal';
  location: string;
  summary: string;
}

export interface FaqEntry {
  q: string;
  a: string;
}

export const NEWS_ARTICLES: NewsArticle[] = [
  {
    slug: 'elastic-infiniband-bosphorus',
    date: 'Nov 14, 2026',
    title: 'Introducing Elastic InfiniBand across our Gebze and Esenyurt campuses',
    image: '/images/news-infiniband.jpg',
    category: 'Infrastructure',
    readTime: '4 min read',
    summary:
      'Programmatic 400Gbps Quantum-2 InfiniBand partitions let teams isolate multi-tenant training jobs and dynamically grow partitions as cluster reservations expand.',
    body: [
      'Training frontier models in Istanbul used to mean choosing between rigid bare-metal silos or noisy Ethernet virtual machines. Starting today, Elastic InfiniBand Partitions are available across both our Gebze (ist-east) and Esenyurt (ist-west) campuses.',
      'With a single API call or `ist partitions create` command, you can bind newly leased H200 or B300 nodes into an isolated non-blocking RDMA fabric. Separate runs stay cryptographically and physically partitioned at the switch P_Key layer.',
      'When your pre-training run scales from 64 to 512 GPUs via the Istanbul Compute order book, additional nodes join the active partition in under 20 seconds without restarting your checkpoint or tearing down NCCL rings.',
    ],
  },
  {
    slug: 'emea-labs-resale-market',
    date: 'Oct 28, 2026',
    title: 'How Turkish foundation model labs scale to 1,024 H200s via Istanbul Compute’s resale book',
    image: '/images/news-datacenter.jpg',
    category: 'Compute Market',
    readTime: '5 min read',
    summary:
      'Case study: regional AI labs combine baseline quarterly reservations with burst liquidity from subleased compute blocks—cutting effective GPU cost by 34%.',
    body: [
      'Capital efficiency matters everywhere, especially for independent AI research teams building Turkish and multilingual foundation models across EMEA. Overbuying a 12-month cluster leaves GPUs idle between ablations; buying pure on-demand leaves you exposed during checkpoint deadlines.',
      'By running on Istanbul Compute’s physical-settlement order book, labs commit to a baseline 128-GPU block and automatically list idle evaluation hours back onto the market.',
      'During high-demand evaluation windows, burst participants clear surplus capacity at 1.4x–3.2x spot multipliers, turning idle depreciation into direct cash offset against reserved compute.',
    ],
  },
  {
    slug: 'bosphorus-optical-corridors',
    date: 'Oct 09, 2026',
    title: 'Building sub-millisecond optical compute corridors across the Bosphorus',
    image: '/images/news-istanbul-lab.jpg',
    category: 'Architecture',
    readTime: '6 min read',
    summary:
      'Dual-diverse dark fiber paths linking Europe and Asia give Istanbul Compute <18ms reach to Frankfurt, <22ms to Riyadh, and zero egress fees.',
    body: [
      'Istanbul sits at one of the world’s premier geographic intersections: a natural bridge linking European research universities, Balkan & MENA startups, and sovereign AI workloads.',
      'Our engineering team engineered dual-diverse subsea and terrestrial DWDM optical rings across the Bosphorus, pairing direct-to-chip liquid cooling in Gebze with low-latency inference POPs on the European side.',
      'Combined with $0 ingress and $0 egress bandwidth fees, teams can stream terabyte-scale shards from European or Middle Eastern object stores straight into NVMe scratch without surprise cloud transit bills.',
    ],
  },
];

export const OPEN_ROLES: OpenRole[] = [
  {
    id: 'dist-sys',
    title: 'Distributed Systems Engineer (Scheduler & Order Book)',
    department: 'Engineering',
    location: 'Karaköy, Istanbul',
    summary:
      'Build the deterministic physical-settlement matching engine, lease preemption hooks, and cluster state reconciliation loops in Rust and Go.',
  },
  {
    id: 'ib-net',
    title: 'InfiniBand & Optical Networking Engineer',
    department: 'Infrastructure',
    location: 'Gebze / Istanbul',
    summary:
      'Operate 400Gbps NDR/XDR InfiniBand fabrics, P_Key partition automation, and cross-Bosphorus DWDM optical links.',
  },
  {
    id: 'dc-power',
    title: 'Data Center Power & Liquid Cooling Lead',
    department: 'Operations',
    location: 'Gebze, Kocaeli',
    summary:
      'Own CDU manifolds, 130kW+ liquid-cooled rack deployments, medium-voltage substations, and thermal telemetry for B300/GB300 halls.',
  },
  {
    id: 'kernel-rdma',
    title: 'Kernel / RDMA & Virtualization Engineer',
    department: 'Engineering',
    location: 'Istanbul / Remote EMEA',
    summary:
      'Push bare-metal-equivalent GPU & NIC passthrough boot times below 35 seconds with zero jitter on multi-node NCCL AllReduce.',
  },
  {
    id: 'cluster-finance',
    title: 'Hardware Supply Chain & Cluster Finance',
    department: 'Operations',
    location: 'Istanbul',
    summary:
      'Structure GPU cluster partnerships with EMEA colocation owners and sovereign/enterprise hosts via Clusters-to-Spec.',
  },
  {
    id: 'legal-emea',
    title: 'Legal & EMEA Regulatory Counsel',
    department: 'Legal',
    location: 'Istanbul',
    summary:
      'Draft compute sublease contracts, KVKK/GDPR compliance frameworks, and cross-border energy & telecom agreements.',
  },
];

export const FAQ_ENTRIES: FaqEntry[] = [
  {
    q: 'Do you offer both Bare Metal and Virtual Machines?',
    a: 'Yes. Both VMs (with full PCIe GPU & InfiniBand SR-IOV/VF passthrough) and single-tenant Bare Metal nodes run on the same underlying order book, so you can mix rapid-boot VMs for experimentation with dedicated bare metal for multi-week pre-training.',
  },
  {
    q: 'How fast do instances spin up after matching on the order book?',
    a: 'Pre-warmed GPU VMs boot and attach to your InfiniBand partition in under 50 seconds. Bare-metal node reprovisioning with custom OS images completes in roughly 3 minutes via iPXE + NVMe snapshot streaming.',
  },
  {
    q: 'Is full InfiniBand interconnect supported between nodes?',
    a: 'Yes. Every multi-GPU H200 and B300 block connects via rail-optimized 400Gbps NVIDIA Quantum-2 InfiniBand. Elastic InfiniBand Partitions keep separate tenant jobs isolated at the hardware fabric layer.',
  },
  {
    q: 'What happens if a GPU node experiences a hardware or Xid fault?',
    a: 'Our continuous fabric health daemon detects ECC, NVLink, or Xid errors automatically. Affected nodes are cordoned, replaced from hot-spare capacity in your campus within minutes, and any lost GPU-minutes are credited automatically.',
  },
  {
    q: 'Are there data egress or ingress fees?',
    a: '$0 ingress and $0 egress across all Istanbul Compute campuses. Move datasets, checkpoints, and weights freely between Gebze, Esenyurt, Frankfurt, or your own S3 buckets without bandwidth surcharges.',
  },
  {
    q: 'What support hours and channels are included?',
    a: 'Direct Slack/Discord engineering channels and 24/7 Istanbul NOC hardware on-call are included for all active cluster reservations, with standard account engineering coverage from 08:30 to 20:00 TRT (UTC+3).',
  },
];

export const HARDWARE_SPECS = [
  {
    sku: 'ist-b300-nvl72',
    system: 'NVIDIA GB300 NVL72',
    gpus: '72× Blackwell Ultra B300',
    vram: '20.7 TB HBM3e (288 GB / GPU)',
    interconnect: 'NVLink 5 (130 TB/s) + ConnectX-8 800Gb/s',
    cooling: 'Direct-to-Chip Liquid (45°C warm water)',
    campus: 'ist-east (Gebze-1)',
  },
  {
    sku: 'ist-b300-hgx',
    system: 'NVIDIA HGX B300 8-GPU',
    gpus: '8× B300 SXM',
    vram: '2.3 TB HBM3e',
    interconnect: '8× 400Gbps Quantum-2 InfiniBand (Rail)',
    cooling: 'Direct-to-Chip Liquid',
    campus: 'ist-east / ist-west',
  },
  {
    sku: 'ist-h200-hgx',
    system: 'NVIDIA HGX H200 8-GPU',
    gpus: '8× H200 SXM (141 GB)',
    vram: '1.128 TB HBM3e (4.8 TB/s)',
    interconnect: '8× 400Gbps NDR InfiniBand',
    cooling: 'Air / Rear-Door Heat Exchanger',
    campus: 'ist-west (Esenyurt) / ist-east',
  },
];

export function generateMarkdownDocument(route: RouteId): string {
  const header = `# istcompute — The Istanbul Compute Company\n\n> Supercomputers you can sublease. Built along the Bosphorus corridor.\n> Active Route: /${route === 'home' ? '' : route} | Status: All systems normal\n\n---\n\n`;

  if (route === 'about') {
    return (
      header +
      `## About Istanbul Compute\n\nIstanbul Compute exists to bring liquid-settled, institutional-grade GPU supercomputing to the crossroads of Europe and MENA.\n\n- **Campuses:** Gebze-1 (ist-east, 24 MW liquid-cooled) & Esenyurt-1 (ist-west, 12 MW)\n- **Network Latency:** < 0.35ms cross-Bosphorus, < 18ms Frankfurt, < 22ms Riyadh/Dubai\n- **Model:** Physical-settlement compute order book. Reserve what you need, sublease what you don't.\n`
    );
  }

  if (route === 'requirements') {
    return (
      header +
      `## Hardware Cluster Requirements (v2.1.0)\n\n` +
      HARDWARE_SPECS.map(
        (s) =>
          `### ${s.system} (\`${s.sku}\`)\n- **GPUs:** ${s.gpus}\n- **Memory:** ${s.vram}\n- **Fabric:** ${s.interconnect}\n- **Cooling:** ${s.cooling}\n- **Campus:** ${s.campus}`
      ).join('\n\n')
    );
  }

  return (
    header +
    `## Supercomputers you can sublease\n\nWe build data centers along the Bosphorus corridor, the GPU clusters inside them, & the cloud on top. Get VMs & Bare Metal from the only cloud designed to let you sublease your reserved capacity when plans change.\n\n### Resell — Sell back compute you don't use\nReserve the compute you need and resell what you don't, so idle GPUs become revenue instead of sunk cost.\n\n### InfiniBand — Elastic InfiniBand Partitions\nCreate isolated 400Gbps Quantum-2 InfiniBand fabrics programmatically across Gebze and Esenyurt.\n\n### CLI — \`ist\`\n\`\`\`bash\ncurl -fsSL https://istcompute.com/install.sh | sh\nist buy --count 32 --gpu h200 --region ist-west --duration 3d\nist sell --count 8 --min-rate 2.85\nist instances create --name anatolia-run-1\nist instances ssh anatolia-run-1\n\`\`\`\n\n### Latest News\n` +
    NEWS_ARTICLES.map((n) => `- **${n.date}** — ${n.title}`).join('\n') +
    `\n\n### Open Roles\n` +
    OPEN_ROLES.map((r) => `- **${r.title}** (${r.department}, ${r.location})`).join('\n')
  );
}
