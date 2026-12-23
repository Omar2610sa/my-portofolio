'use client';

import type { ReactNode } from 'react';
import Snowfall from 'react-snowfall';

export default function SnowfallSections({ children }: { children: ReactNode }) {
  return (
    <div className="relative">
      <Snowfall
        color="#ffffff"
        snowflakeCount={120}
        speed={[0.5, 1.5]}
        wind={[-0.3, 0.3]}
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          zIndex: 20,
          pointerEvents: 'none',
        }}
      />
      <div className="relative z-10">{children}</div>
    </div>
  );
}
