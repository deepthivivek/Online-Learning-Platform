'use client';

import React from 'react';
import { CoverMotif } from '@/types/lms';

interface CourseArtworkProps {
  gradient: string;
  accent: string;
  motif: CoverMotif;
  title: string;
  className?: string;
}

export function CourseArtwork({
  gradient,
  accent,
  motif,
  title,
  className = '',
}: CourseArtworkProps) {
  return (
    <div
      className={`relative overflow-hidden bg-gradient-to-br ${gradient} select-none ${className}`}
      role="img"
      aria-label={`${title} course artwork`}
    >
      {/* Subtle architectural grid lines */}
      <svg
        className="absolute inset-0 h-full w-full opacity-20"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern
            id={`grid-${motif}-${accent.replace('#', '')}`}
            width="32"
            height="32"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 32 0 L 0 0 0 32"
              fill="none"
              stroke="rgba(255,255,255,0.22)"
              strokeWidth="0.75"
            />
          </pattern>
        </defs>
        <rect
          width="100%"
          height="100%"
          fill={`url(#grid-${motif}-${accent.replace('#', '')})`}
        />
      </svg>

      {/* Bespoke geometric motif */}
      <svg
        viewBox="0 0 320 180"
        className="relative z-10 h-full w-full"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <defs>
          <radialGradient id={`glow-${motif}`} cx="70%" cy="30%" r="65%">
            <stop offset="0%" stopColor={accent} stopOpacity="0.45" />
            <stop offset="100%" stopColor={accent} stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="320" height="180" fill={`url(#glow-${motif})`} />

        {motif === 'grid-architecture' && (
          <g stroke="rgba(255,255,255,0.38)" strokeWidth="1.2" fill="none">
            <rect x="44" y="34" width="96" height="62" rx="4" fill="rgba(255,255,255,0.06)" />
            <rect x="164" y="34" width="112" height="28" rx="4" fill="rgba(255,255,255,0.09)" />
            <rect x="164" y="72" width="52" height="72" rx="4" fill="rgba(255,255,255,0.05)" />
            <rect x="224" y="72" width="52" height="72" rx="4" fill="rgba(255,255,255,0.08)" />
            <rect x="44" y="108" width="96" height="36" rx="4" />
            <line x1="140" y1="64" x2="164" y2="48" stroke={accent} strokeWidth="1.8" />
            <line x1="140" y1="126" x2="164" y2="108" stroke={accent} strokeWidth="1.8" />
          </g>
        )}

        {motif === 'vector-embedding' && (
          <g fill="none">
            <circle cx="160" cy="90" r="56" stroke="rgba(255,255,255,0.18)" strokeDasharray="4 4" />
            <circle cx="160" cy="90" r="32" stroke="rgba(255,255,255,0.28)" />
            <line x1="88" y1="54" x2="160" y2="90" stroke={accent} strokeWidth="1.6" />
            <line x1="234" y1="50" x2="160" y2="90" stroke="rgba(255,255,255,0.45)" strokeWidth="1.4" />
            <line x1="104" y1="138" x2="160" y2="90" stroke="rgba(255,255,255,0.45)" strokeWidth="1.4" />
            <line x1="224" y1="134" x2="160" y2="90" stroke={accent} strokeWidth="1.6" />
            <circle cx="160" cy="90" r="6" fill="#ffffff" />
            <circle cx="88" cy="54" r="4.5" fill={accent} stroke="#ffffff" strokeWidth="1.2" />
            <circle cx="234" cy="50" r="4.5" fill="#ffffff" />
            <circle cx="104" cy="138" r="4.5" fill="#ffffff" />
            <circle cx="224" cy="134" r="4.5" fill={accent} stroke="#ffffff" strokeWidth="1.2" />
          </g>
        )}

        {motif === 'distributed-mesh' && (
          <g fill="none">
            {[
              [70, 52],
              [160, 40],
              [250, 56],
              [96, 130],
              [224, 128],
            ].map(([cx, cy], idx) => (
              <g key={idx}>
                <circle cx={cx} cy={cy} r="14" fill="rgba(255,255,255,0.08)" stroke="rgba(255,255,255,0.42)" strokeWidth="1.2" />
                <circle cx={cx} cy={cy} r="3.5" fill={idx % 2 === 0 ? accent : '#ffffff'} />
              </g>
            ))}
            <path
              d="M70 52 L160 40 L250 56 L224 128 L96 130 Z M70 52 L224 128 M160 40 L96 130"
              stroke="rgba(255,255,255,0.28)"
              strokeWidth="1.2"
            />
          </g>
        )}

        {motif === 'graph-nodes' && (
          <g fill="none">
            <path
              d="M54 126 C92 48, 134 134, 174 62 S 240 120, 274 52"
              stroke={accent}
              strokeWidth="2.2"
            />
            <path
              d="M54 90 L118 52 L174 124 L236 76 L274 114"
              stroke="rgba(255,255,255,0.34)"
              strokeWidth="1.3"
              strokeDasharray="3 3"
            />
            {[
              [54, 126],
              [118, 52],
              [174, 62],
              [236, 76],
              [274, 52],
            ].map(([x, y], i) => (
              <circle key={i} cx={x} cy={y} r="5" fill="#ffffff" stroke={accent} strokeWidth="2" />
            ))}
          </g>
        )}

        {motif === 'typographic-planes' && (
          <g fill="none">
            <rect x="52" y="34" width="124" height="112" rx="6" fill="rgba(255,255,255,0.07)" stroke="rgba(255,255,255,0.3)" />
            <rect x="138" y="48" width="130" height="84" rx="6" fill="rgba(15,23,42,0.45)" stroke={accent} strokeWidth="1.5" />
            <line x1="156" y1="74" x2="246" y2="74" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" />
            <line x1="156" y1="92" x2="228" y2="92" stroke="rgba(255,255,255,0.5)" strokeWidth="2" strokeLinecap="round" />
            <line x1="156" y1="106" x2="210" y2="106" stroke="rgba(255,255,255,0.35)" strokeWidth="2" strokeLinecap="round" />
          </g>
        )}

        {motif === 'compiler-waves' && (
          <g fill="none">
            {[0, 1, 2, 3, 4].map((row) => (
              <path
                key={row}
                d={`M 36 ${48 + row * 21} Q 110 ${28 + row * 21}, 164 ${48 + row * 21} T 284 ${48 + row * 21}`}
                stroke={row === 2 ? accent : 'rgba(255,255,255,0.28)'}
                strokeWidth={row === 2 ? '2.2' : '1.2'}
              />
            ))}
          </g>
        )}

        {motif === 'neural-lattice' && (
          <g fill="none">
            {[56, 90, 124].map((y1, i) =>
              [44, 75, 105, 136].map((y2, j) => (
                <line
                  key={`${i}-${j}`}
                  x1="78"
                  y1={y1}
                  x2="160"
                  y2={y2}
                  stroke="rgba(255,255,255,0.18)"
                  strokeWidth="1"
                />
              ))
            )}
            {[44, 75, 105, 136].map((y2, i) =>
              [64, 116].map((y3, j) => (
                <line
                  key={`b-${i}-${j}`}
                  x1="160"
                  y1={y2}
                  x2="242"
                  y2={y3}
                  stroke={i % 2 === 0 ? accent : 'rgba(255,255,255,0.26)'}
                  strokeWidth="1.2"
                />
              ))
            )}
            {[56, 90, 124].map((y, i) => (
              <circle key={`l1-${i}`} cx="78" cy={y} r="5" fill="#ffffff" />
            ))}
            {[44, 75, 105, 136].map((y, i) => (
              <circle key={`l2-${i}`} cx="160" cy={y} r="5" fill={accent} stroke="#ffffff" strokeWidth="1.2" />
            ))}
            {[64, 116].map((y, i) => (
              <circle key={`l3-${i}`} cx="242" cy={y} r="6" fill="#ffffff" />
            ))}
          </g>
        )}

        {motif === 'storage-b-tree' && (
          <g fill="none" stroke="rgba(255,255,255,0.35)" strokeWidth="1.3">
            <rect x="122" y="30" width="76" height="22" rx="3" fill="rgba(255,255,255,0.12)" />
            <rect x="52" y="78" width="64" height="22" rx="3" fill="rgba(255,255,255,0.08)" />
            <rect x="204" y="78" width="64" height="22" rx="3" fill="rgba(255,255,255,0.08)" />
            <rect x="34" y="128" width="52" height="20" rx="3" fill="rgba(255,255,255,0.14)" stroke={accent} />
            <rect x="96" y="128" width="52" height="20" rx="3" fill="rgba(255,255,255,0.06)" />
            <rect x="172" y="128" width="52" height="20" rx="3" fill="rgba(255,255,255,0.06)" />
            <rect x="234" y="128" width="52" height="20" rx="3" fill="rgba(255,255,255,0.14)" stroke={accent} />
            <line x1="145" y1="52" x2="84" y2="78" />
            <line x1="175" y1="52" x2="236" y2="78" />
            <line x1="74" y1="100" x2="60" y2="128" />
            <line x1="94" y1="100" x2="122" y2="128" />
            <line x1="226" y1="100" x2="198" y2="128" />
            <line x1="246" y1="100" x2="260" y2="128" />
            <line x1="86" y1="138" x2="96" y2="138" stroke={accent} strokeWidth="2" />
            <line x1="148" y1="138" x2="172" y2="138" stroke={accent} strokeWidth="2" />
            <line x1="224" y1="138" x2="234" y2="138" stroke={accent} strokeWidth="2" />
          </g>
        )}

        {motif === 'database-tables' && (
          <g fill="none" stroke="rgba(255,255,255,0.36)" strokeWidth="1.2">
            <rect x="40" y="34" width="102" height="112" rx="5" fill="rgba(255,255,255,0.07)" />
            <line x1="40" y1="58" x2="142" y2="58" stroke={accent} strokeWidth="1.8" />
            <line x1="54" y1="76" x2="128" y2="76" stroke="rgba(255,255,255,0.45)" />
            <line x1="54" y1="96" x2="116" y2="96" stroke="rgba(255,255,255,0.32)" />
            <line x1="54" y1="116" x2="124" y2="116" stroke="rgba(255,255,255,0.32)" />
            <rect x="178" y="42" width="102" height="96" rx="5" fill="rgba(15,23,42,0.38)" stroke={accent} />
            <line x1="178" y1="66" x2="280" y2="66" stroke="rgba(255,255,255,0.4)" />
            <line x1="192" y1="84" x2="262" y2="84" stroke="rgba(255,255,255,0.4)" />
            <line x1="192" y1="104" x2="248" y2="104" stroke="rgba(255,255,255,0.3)" />
            <path d="M 142 84 C 160 84, 160 84, 178 84" stroke={accent} strokeWidth="2" />
            <circle cx="142" cy="84" r="3.5" fill="#ffffff" />
            <circle cx="178" cy="84" r="3.5" fill={accent} />
          </g>
        )}

        {motif === 'container-cluster' && (
          <g fill="none">
            <rect x="38" y="30" width="244" height="120" rx="8" stroke="rgba(255,255,255,0.28)" strokeDasharray="5 4" />
            {[
              [56, 48],
              [132, 48],
              [208, 48],
              [94, 98],
              [174, 98],
            ].map(([x, y], idx) => (
              <g key={idx}>
                <rect
                  x={x}
                  y={y}
                  width="56"
                  height="36"
                  rx="4"
                  fill="rgba(255,255,255,0.09)"
                  stroke={idx % 2 === 0 ? accent : 'rgba(255,255,255,0.45)'}
                  strokeWidth="1.4"
                />
                <circle cx={x + 12} cy={y + 12} r="3" fill={idx % 2 === 0 ? accent : '#ffffff'} />
                <line x1={x + 22} y1={y + 12} x2={x + 44} y2={y + 12} stroke="rgba(255,255,255,0.5)" strokeWidth="1.6" />
                <line x1={x + 10} y1={y + 24} x2={x + 46} y2={y + 24} stroke="rgba(255,255,255,0.28)" strokeWidth="1.4" />
              </g>
            ))}
          </g>
        )}
      </svg>
    </div>
  );
}
