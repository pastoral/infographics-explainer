import React from 'react';
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';

const PTS = [
  { yr: '2020', val: 460, x: 70, y: 318 },
  { yr: '2021', val: 495, x: 232, y: 302 },
  { yr: '2022', val: 550, x: 394, y: 278 },
  { yr: '2023', val: 640, x: 556, y: 236 },
  { yr: '2024', val: 820, x: 718, y: 152 },
  { yr: '2026', val: 1050, x: 880, y: 48 },
];

export const PowerChart: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Line draw progress (frames 18 -> 105 = 0.6s -> 3.5s)
  const drawProg = interpolate(frame, [18, 105], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const eased = drawProg < 0.5 ? 2 * drawProg * drawProg : 1 - Math.pow(-2 * drawProg + 2, 2) / 2;
  const totalLen = 960;
  const dashOffset = totalLen * (1 - eased);

  // Live TWh counter driven by Remotion interpolation
  const currentTwh = Math.round(460 + (1050 - 460) * eased);

  // Area fill fade
  const areaOpacity = interpolate(frame, [50, 105], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  // Peak badge spring pop
  const badgeScale = spring({ frame: frame - 102, fps, config: { damping: 11, stiffness: 180 } });
  const pulseR = 14 + 12 * ((frame % 36) / 36);
  const pulseOp = frame >= 102 ? Math.max(0, 0.7 - ((frame % 36) / 36) * 0.7) : 0;

  // Path string
  const lineD = PTS.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ');
  const areaD = `${lineD} L 880 390 L 70 390 Z`;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#ffffff',
        borderRadius: 22,
        border: '2px solid #d8e1e8',
        padding: '34px 44px',
        fontFamily: 'Segoe UI, Montserrat, Arial, sans-serif',
        boxSizing: 'border-box',
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 8 }}>
        <div style={{ fontSize: 34, fontWeight: 900, color: '#21243c' }}>
          Global Data Center Power Demand
        </div>
        <div style={{ fontSize: 48, fontWeight: 900, color: '#e52521', fontVariantNumeric: 'tabular-nums' }}>
          {currentTwh.toLocaleString()} TWh
        </div>
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
        <div style={{ fontSize: 20, fontWeight: 700, color: '#6c7a8d' }}>
          Projected electricity consumption (2020 – 2026) · Rendered via Remotion
        </div>
        <div
          style={{
            padding: '6px 16px',
            borderRadius: 8,
            backgroundColor: '#e52521',
            color: '#ffffff',
            fontSize: 19,
            fontWeight: 900,
            transform: `scale(${badgeScale})`,
            transformOrigin: 'right center',
          }}
        >
          +128% SURGE
        </div>
      </div>

      <svg viewBox="0 0 930 430" width={930} height={430}>
        {/* Crisp 1.5px editorial grid */}
        <g stroke="#dce4ec" strokeWidth={1.5}>
          {[48, 133, 218, 304, 390].map((y) => (
            <line key={y} x1={70} y1={y} x2={880} y2={y} />
          ))}
          {PTS.map((p) => (
            <line key={p.yr} x1={p.x} y1={48} x2={p.x} y2={390} />
          ))}
        </g>

        {/* Subtle animated bar columns behind curve */}
        {PTS.map((p, idx) => {
          const barProg = spring({ frame: frame - (16 + idx * 12), fps, config: { damping: 14, stiffness: 120 } });
          const fullH = 390 - p.y;
          const h = Math.max(0, fullH * barProg);
          return (
            <rect
              key={p.yr}
              x={p.x - 18}
              y={390 - h}
              width={36}
              height={h}
              rx={6}
              fill={idx === PTS.length - 1 ? 'rgba(229, 37, 33, 0.22)' : 'rgba(70, 137, 179, 0.14)'}
            />
          );
        })}

        {/* Axis labels */}
        <g fill="#6c7a8d" fontSize={18} fontWeight={700}>
          <text x={8} y={54}>1000</text>
          <text x={18} y={139}>800</text>
          <text x={18} y={224}>600</text>
          <text x={18} y={310}>400</text>
          <text x={18} y={396}>200</text>
          {PTS.map((p, i) => (
            <text
              key={p.yr}
              x={p.x - 20}
              y={422}
              fill={i === PTS.length - 1 ? '#e52521' : '#6c7a8d'}
              fontWeight={i === PTS.length - 1 ? 900 : 700}
            >
              {p.yr}
            </text>
          ))}
        </g>

        {/* Gradient fill under curve */}
        <defs>
          <linearGradient id="redGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#e52521" stopOpacity={0.26} />
            <stop offset="100%" stopColor="#e52521" stopOpacity={0.02} />
          </linearGradient>
        </defs>
        <path d={areaD} fill="url(#redGrad)" opacity={areaOpacity} />

        {/* Exponential red curve */}
        <path
          d={lineD}
          fill="none"
          stroke="#e52521"
          strokeWidth={8}
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeDasharray={totalLen}
          strokeDashoffset={dashOffset}
        />

        {/* Animated peak pulse ring */}
        <circle cx={880} cy={48} r={pulseR} fill="none" stroke="#e52521" strokeWidth={4} opacity={pulseOp} />
        <circle cx={880} cy={48} r={13 * badgeScale} fill="#e52521" stroke="#ffffff" strokeWidth={5} />
      </svg>
    </AbsoluteFill>
  );
};
