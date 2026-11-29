import React from 'react';

interface SparklineProps {
  values: readonly number[];
  color?: string;
  label: string;
}

export const Sparkline: React.FC<SparklineProps> = ({ values, color = '#059669', label }) => {
  if (values.length === 0) return null;
  const min = Math.min(...values);
  const max = Math.max(...values);
  const range = Math.max(1, max - min);
  const width = 180;
  const height = 44;

  const points = values
    .map((v, idx) => {
      const x = (idx / Math.max(1, values.length - 1)) * width;
      const y = height - ((v - min) / range) * (height - 8) - 4;
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    })
    .join(' ');

  return (
    <div className="inline-flex items-center">
      <svg
        width={width}
        height={height}
        viewBox={`0 0 ${width} ${height}`}
        aria-hidden="true"
        className="overflow-visible"
      >
        <polyline
          fill="none"
          stroke={color}
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          points={points}
        />
      </svg>
      <span className="sr-only">
        {label}: minimum {min}, maximum {max}, latest {values[values.length - 1]}
      </span>
    </div>
  );
};
