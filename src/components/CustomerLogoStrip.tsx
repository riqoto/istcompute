import React from 'react';

export const CustomerLogoStrip: React.FC = () => {
  const logos = [
    {
      name: 'Boğaziçi AI',
      svg: (
        <svg width="108" height="22" viewBox="0 0 116 24" fill="none">
          <rect x="2" y="5" width="14" height="14" rx="2" stroke="#71717A" strokeWidth="1.6" />
          <path d="M5 15L9 9L13 15H5Z" fill="#71717A" />
          <text x="23" y="16" fontFamily="var(--font-sans)" fontSize="13" fontWeight="600" fill="#64646D">
            Boğaziçi AI
          </text>
        </svg>
      ),
    },
    {
      name: 'Kumru LLM',
      svg: (
        <svg width="104" height="22" viewBox="0 0 110 24" fill="none">
          <path d="M4 17L10 6L16 17H12L10 13L8 17H4Z" fill="#71717A" />
          <circle cx="15" cy="8" r="2" fill="#71717A" />
          <text x="24" y="16" fontFamily="var(--font-sans)" fontSize="13" fontWeight="600" fill="#64646D">
            Kumru
          </text>
        </svg>
      ),
    },
    {
      name: 'Anatolia Robotics',
      svg: (
        <svg width="128" height="22" viewBox="0 0 136 24" fill="none">
          <polygon points="10,4 17,8 17,16 10,20 3,16 3,8" stroke="#71717A" strokeWidth="1.5" fill="none" />
          <circle cx="10" cy="12" r="2.2" fill="#71717A" />
          <text x="24" y="13" fontFamily="var(--font-mono)" fontSize="9.5" fontWeight="500" fill="#64646D">
            ANATOLIA
          </text>
          <text x="24" y="21" fontFamily="var(--font-mono)" fontSize="8" fill="#8A8A93">
            ROBOTICS
          </text>
        </svg>
      ),
    },
    {
      name: 'Galata Bio',
      svg: (
        <svg width="104" height="22" viewBox="0 0 110 24" fill="none">
          <circle cx="9" cy="12" r="6" stroke="#71717A" strokeWidth="1.5" />
          <path d="M9 6V18M3 12H15" stroke="#71717A" strokeWidth="1.3" />
          <text x="22" y="16" fontFamily="var(--font-sans)" fontSize="13" fontWeight="500" fill="#64646D">
            Galata Bio
          </text>
        </svg>
      ),
    },
    {
      name: 'İTÜ DeepTech',
      svg: (
        <svg width="110" height="22" viewBox="0 0 116 24" fill="none">
          <rect x="2" y="6" width="3" height="12" fill="#71717A" />
          <rect x="7" y="6" width="7" height="3" fill="#71717A" />
          <rect x="9" y="10" width="3" height="8" fill="#71717A" />
          <rect x="16" y="6" width="3" height="12" fill="#71717A" />
          <text x="26" y="16" fontFamily="var(--font-mono)" fontSize="11.5" fontWeight="500" fill="#64646D">
            İTÜ LABS
          </text>
        </svg>
      ),
    },
  ];

  return (
    <div className="logo-strip" aria-label="Ecosystem teams using Istanbul Compute">
      {logos.map((logo) => (
        <div key={logo.name} className="logo-strip-item" title={logo.name}>
          {logo.svg}
        </div>
      ))}
    </div>
  );
};
