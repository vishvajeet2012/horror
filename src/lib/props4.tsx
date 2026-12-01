// Props added for Part 4+: the chhathi-night cradle flashback.
import React from 'react';

// Baby Aaru in a hanging cradle on his sixth night; through the window, the well under the moon.
export const Cradle: React.FC<{ t: number }> = ({ t }) => {
  const sw = Math.sin(t * 1.4) * 4;
  return (
    <g>
      <defs>
        <radialGradient id="crLamp" cx="30%" cy="60%" r="70%">
          <stop offset="0%" stopColor="#c27a2c" stopOpacity={0.5} />
          <stop offset="100%" stopColor="#c27a2c" stopOpacity={0} />
        </radialGradient>
      </defs>
      <rect width={1080} height={1920} fill="#1a120b" />
      <rect width={1080} height={1920} fill="url(#crLamp)" />
      <rect y={300} width={1080} height={46} fill="#0f0905" />
      {/* window with the well outside */}
      <rect x={700} y={620} width={300} height={380} fill="#1d2a40" />
      <circle cx={930} cy={690} r={30} fill="#d9dde6" opacity={0.75} />
      <ellipse cx={850} cy={900} rx={70} ry={18} fill="#4d5560" />
      <rect x={780} y={900} width={140} height={70} fill="#3a414b" />
      <ellipse cx={850} cy={902} rx={56} ry={12} fill="#05070a" />
      {[760, 820, 880, 940].map((x) => <rect key={x} x={x - 5} y={620} width={10} height={380} fill="#0b0805" />)}
      <rect x={690} y={610} width={320} height={400} fill="none" stroke="#0b0805" strokeWidth={18} />
      {/* hanging cradle */}
      <g transform={`rotate(${sw} 420 346)`}>
        <line x1={300} y1={346} x2={300} y2={1050} stroke="#6b5235" strokeWidth={5} />
        <line x1={540} y1={346} x2={540} y2={1050} stroke="#6b5235" strokeWidth={5} />
        <path d="M 250 1050 Q 420 1250 590 1050 Z" fill="#4a3018" />
        <path d="M 250 1050 Q 420 1250 590 1050" stroke="#2a1a0c" strokeWidth={10} fill="none" />
        <ellipse cx={420} cy={1080} rx={120} ry={46} fill="#e8e1d2" />
        <circle cx={350} cy={1070} r={30} fill="#c9a98a" />
        <path d="M 336 1068 q 6 5 12 0 M 356 1068 q 6 5 12 0" stroke="#3a2a1a" strokeWidth={2} fill="none" />
      </g>
    </g>
  );
};
