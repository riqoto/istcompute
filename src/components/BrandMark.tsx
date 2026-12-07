import React from 'react';

export const BrandMark: React.FC<{ size?: number }> = ({ size = 20 }) => (
  <img
    src="/images/istcompute.jpeg"
    alt="istcompute emblem"
    width={size}
    height={size}
    style={{
      width: size,
      height: size,
      objectFit: 'contain',
      mixBlendMode: 'multiply',
      display: 'block',
    }}
  />
);
