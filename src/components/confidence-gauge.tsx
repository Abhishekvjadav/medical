'use client';

import { useState, useEffect } from 'react';

const getStrokeColor = (value: number) => {
  if (value < 50) return 'hsl(var(--destructive))';
  if (value < 80) return 'hsl(var(--chart-4))';
  return 'hsl(var(--primary))';
};

export default function ConfidenceGauge({ value }: { value: number }) {
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    let start = 0;
    const end = value;
    if (start === end) return;

    let animationFrameId: number;

    const step = (timestamp: number) => {
      start += (end - start) * 0.1;
      if (Math.abs(end - start) < 0.1) {
        start = end;
      }
      setDisplayValue(Math.round(start));

      if (start < end) {
        animationFrameId = requestAnimationFrame(step);
      }
    };

    animationFrameId = requestAnimationFrame(step);

    return () => cancelAnimationFrame(animationFrameId);
  }, [value]);

  const radius = 54;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (displayValue / 100) * circumference;
  const color = getStrokeColor(displayValue);

  return (
    <div className="relative flex items-center justify-center" style={{ width: 140, height: 140 }}>
      <svg className="absolute top-0 left-0" width="140" height="140" viewBox="0 0 140 140">
        <circle
          cx="70"
          cy="70"
          r={radius}
          fill="none"
          stroke="hsl(var(--muted))"
          strokeWidth="12"
        />
        <circle
          cx="70"
          cy="70"
          r={radius}
          fill="none"
          stroke={color}
          strokeWidth="12"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
          transform="rotate(-90 70 70)"
          style={{ transition: 'stroke-dashoffset 0.35s, stroke 0.35s' }}
        />
      </svg>
      <div className="flex flex-col items-center">
        <span className="text-3xl font-bold" style={{ color: color }}>
          {displayValue}%
        </span>
        <span className="text-sm font-medium text-muted-foreground">Confidence</span>
      </div>
    </div>
  );
}
