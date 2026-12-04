import React from 'react';
import { DieFace } from '../data/documentaryData';

interface DiePipIconProps {
  face: DieFace;
  size?: number;
  variant?: 'ink' | 'light' | 'cinnabar' | 'indigo' | 'amber';
  className?: string;
}

const PIP_POSITIONS: Record<DieFace, Array<[number, number]>> = {
  1: [[12, 12]],
  2: [
    [7.5, 7.5],
    [16.5, 16.5],
  ],
  3: [
    [7.5, 7.5],
    [12, 12],
    [16.5, 16.5],
  ],
  4: [
    [7.5, 7.5],
    [16.5, 7.5],
    [7.5, 16.5],
    [16.5, 16.5],
  ],
  5: [
    [7.5, 7.5],
    [16.5, 7.5],
    [12, 12],
    [7.5, 16.5],
    [16.5, 16.5],
  ],
  6: [
    [7.5, 6.8],
    [16.5, 6.8],
    [7.5, 12],
    [16.5, 12],
    [7.5, 17.2],
    [16.5, 17.2],
  ],
};

const PALETTE_MAP = {
  ink: {
    stroke: '#1C1915',
    fill: 'transparent',
    pip: '#1C1915',
  },
  light: {
    stroke: '#EAE3D5',
    fill: 'transparent',
    pip: '#EAE3D5',
  },
  cinnabar: {
    stroke: '#7A241A',
    fill: '#FAF6EF',
    pip: '#7A241A',
  },
  indigo: {
    stroke: '#1D334A',
    fill: '#FAF6EF',
    pip: '#1D334A',
  },
  amber: {
    stroke: '#B9844B',
    fill: 'transparent',
    pip: '#D8A66D',
  },
} as const;

export const DiePipIcon: React.FC<DiePipIconProps> = React.memo(
  ({ face, size = 22, variant = 'ink', className = '' }) => {
    const palette = PALETTE_MAP[variant];
    const pips = PIP_POSITIONS[face];

    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        aria-hidden="true"
        className={`shrink-0 ${className}`}
      >
        <rect
          x="1.75"
          y="1.75"
          width="20.5"
          height="20.5"
          rx="0"
          fill={palette.fill}
          stroke={palette.stroke}
          strokeWidth="1.25"
        />
        {pips.map(([cx, cy], idx) => (
          <circle key={idx} cx={cx} cy={cy} r="1.45" fill={palette.pip} />
        ))}
      </svg>
    );
  }
);
