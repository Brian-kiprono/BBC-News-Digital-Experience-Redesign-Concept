import React, { useState } from 'react';
import { VisualPlateType } from '../types/news';

/**
 * Geometric BBC Three-Block Brand Mark rendered with crisp SVG paths
 * preserving exact 1:1 square proportions and contrast.
 */
export const BBCLogoMark: React.FC<{ size?: 'sm' | 'md' | 'lg'; inverted?: boolean }> = ({
  size = 'md',
  inverted = false,
}) => {
  const h = size === 'sm' ? 20 : size === 'lg' ? 30 : 24;
  const w = Math.round(h * 3.35);

  return (
    <svg
      width={w}
      height={h}
      viewBox="0 0 114 34"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="BBC"
      className="shrink-0 block"
    >
      <rect
        x="0"
        y="0"
        width="34"
        height="34"
        className={inverted ? 'fill-white dark:fill-neutral-950' : 'fill-neutral-950 dark:fill-white'}
      />
      <rect
        x="40"
        y="0"
        width="34"
        height="34"
        className={inverted ? 'fill-white dark:fill-neutral-950' : 'fill-neutral-950 dark:fill-white'}
      />
      <rect
        x="80"
        y="0"
        width="34"
        height="34"
        className={inverted ? 'fill-white dark:fill-neutral-950' : 'fill-neutral-950 dark:fill-white'}
      />
      <path
        d="M10.2 8.2H18.4C21.8 8.2 23.8 9.8 23.8 12.6C23.8 14.5 22.8 15.9 21.1 16.5C23.3 17.1 24.5 18.8 24.5 21.1C24.5 24.1 22.2 25.8 18.6 25.8H10.2V8.2ZM14.1 15.2H17.8C19.3 15.2 20.1 14.4 20.1 13.2C20.1 11.9 19.3 11.3 17.8 11.3H14.1V15.2ZM14.1 22.7H18.1C19.8 22.7 20.6 21.9 20.6 20.5C20.6 19.1 19.7 18.3 18.1 18.3H14.1V22.7Z"
        className={inverted ? 'fill-neutral-950 dark:fill-white' : 'fill-white dark:fill-neutral-950'}
      />
      <path
        d="M50.2 8.2H58.4C61.8 8.2 63.8 9.8 63.8 12.6C63.8 14.5 62.8 15.9 61.1 16.5C63.3 17.1 64.5 18.8 64.5 21.1C64.5 24.1 62.2 25.8 58.6 25.8H50.2V8.2ZM54.1 15.2H57.8C59.3 15.2 60.1 14.4 60.1 13.2C60.1 11.9 59.3 11.3 57.8 11.3H54.1V15.2ZM54.1 22.7H58.1C59.8 22.7 60.6 21.9 60.6 20.5C60.6 19.1 59.7 18.3 58.1 18.3H54.1V22.7Z"
        className={inverted ? 'fill-neutral-950 dark:fill-white' : 'fill-white dark:fill-neutral-950'}
      />
      <path
        d="M98.3 26.1C93.1 26.1 89.6 22.5 89.6 17C89.6 11.5 93.2 7.9 98.4 7.9C101.2 7.9 103.5 8.8 105.1 10.4L102.7 13.1C101.5 11.9 100.2 11.3 98.5 11.3C95.6 11.3 93.7 13.5 93.7 17C93.7 20.5 95.6 22.7 98.6 22.7C100.3 22.7 101.7 22.1 102.9 20.8L105.3 23.4C103.6 25.2 101.3 26.1 98.3 26.1Z"
        className={inverted ? 'fill-neutral-950 dark:fill-white' : 'fill-white dark:fill-neutral-950'}
      />
    </svg>
  );
};

/**
 * EditorialMedia renders verified generated photographs where present,
 * and bespoke location-specific visual plates where illustrative scenes are needed,
 * guaranteeing every story and region displays a unique, sharp image.
 */
export const EditorialMedia: React.FC<{
  imageUrl?: string;
  visualPlate: VisualPlateType;
  alt: string;
  className?: string;
  aspectClass?: string;
  priority?: boolean;
}> = ({ imageUrl, visualPlate, alt, className = '', aspectClass = 'aspect-video', priority = false }) => {
  const [imgFailed, setImgFailed] = useState(false);

  if (imageUrl && !imgFailed) {
    return (
      <div className={`relative overflow-hidden bg-neutral-200 dark:bg-neutral-800 ${aspectClass} ${className}`}>
        <img
          src={imageUrl}
          alt={alt}
          referrerPolicy="no-referrer"
          loading={priority ? 'eager' : 'lazy'}
          onError={() => setImgFailed(true)}
          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.02]"
        />
      </div>
    );
  }

  return (
    <div
      role="img"
      aria-label={alt}
      className={`relative overflow-hidden bg-neutral-900 ${aspectClass} ${className}`}
    >
      <div className="h-full w-full transition-transform duration-500 ease-out group-hover:scale-[1.02]">
        <EditorialPlateSVG plate={visualPlate} />
      </div>
    </div>
  );
};

const EditorialPlateSVG: React.FC<{ plate: VisualPlateType }> = ({ plate }) => {
  switch (plate) {
    case 'plate-semiconductor':
      return (
        <svg viewBox="0 0 800 500" className="h-full w-full object-cover" preserveAspectRatio="xMidYMid slice">
          <defs>
            <linearGradient id="tokyoLab" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#09111E" />
              <stop offset="55%" stopColor="#12233D" />
              <stop offset="100%" stopColor="#0A1526" />
            </linearGradient>
            <radialGradient id="waferGlow" cx="56%" cy="50%" r="48%">
              <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.42" />
              <stop offset="60%" stopColor="#0284C7" stopOpacity="0.14" />
              <stop offset="100%" stopColor="#09111E" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="waferSheen" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#1E293B" />
              <stop offset="45%" stopColor="#0F172A" />
              <stop offset="100%" stopColor="#334155" />
            </linearGradient>
          </defs>
          <rect width="800" height="500" fill="url(#tokyoLab)" />
          {/* Cleanroom glass partitions */}
          <rect x="30" y="24" width="210" height="450" fill="#1E293B" fillOpacity="0.35" stroke="#475569" strokeOpacity="0.4" />
          <rect x="610" y="24" width="160" height="450" fill="#1E293B" fillOpacity="0.35" stroke="#475569" strokeOpacity="0.4" />
          <rect width="800" height="500" fill="url(#waferGlow)" />
          {/* Silicon wafer turntable */}
          <ellipse cx="445" cy="275" rx="225" ry="155" fill="#060D1A" stroke="#64748B" strokeWidth="2.5" />
          <ellipse cx="445" cy="268" rx="205" ry="138" fill="url(#waferSheen)" stroke="#38BDF8" strokeOpacity="0.55" strokeWidth="1.5" />
          {/* Perspective micro-die grid */}
          {Array.from({ length: 8 }).map((_, r) =>
            Array.from({ length: 10 }).map((__, c) => {
              const cx = 290 + c * 31;
              const cy = 165 + r * 26;
              const norm = ((cx - 445) / 185) ** 2 + ((cy - 268) / 122) ** 2;
              if (norm > 0.88) return null;
              return (
                <rect
                  key={`${r}-${c}`}
                  x={cx}
                  y={cy}
                  width="25"
                  height="20"
                  fill={(r + c) % 4 === 0 ? '#0369A1' : '#0F1F38'}
                  stroke="#7DD3FC"
                  strokeOpacity="0.32"
                  strokeWidth="0.7"
                />
              );
            })
          )}
          {/* Robotic optical probe arm & photonic laser */}
          <path d="M60 140 L295 140 L375 235" fill="none" stroke="#94A3B8" strokeWidth="12" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M60 140 L295 140 L375 235" fill="none" stroke="#CBD5E1" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
          <line x1="375" y1="235" x2="460" y2="275" stroke="#EF4444" strokeWidth="2.5" />
          <line x1="460" y1="275" x2="720" y2="335" stroke="#38BDF8" strokeWidth="2" strokeOpacity="0.85" />
          <circle cx="460" cy="275" r="9" fill="#EF4444" fillOpacity="0.4" />
          <circle cx="460" cy="275" r="4" fill="#FCA5A5" />
        </svg>
      );

    case 'plate-observatory':
      return (
        <svg viewBox="0 0 800 500" className="h-full w-full object-cover" preserveAspectRatio="xMidYMid slice">
          <defs>
            <linearGradient id="atacamaSky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#070B14" />
              <stop offset="52%" stopColor="#172544" />
              <stop offset="82%" stopColor="#43303B" />
              <stop offset="100%" stopColor="#7C4A3A" />
            </linearGradient>
            <radialGradient id="milkyBand" cx="62%" cy="28%" r="48%">
              <stop offset="0%" stopColor="#93C5FD" stopOpacity="0.24" />
              <stop offset="100%" stopColor="#070B14" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width="800" height="500" fill="url(#atacamaSky)" />
          <rect width="800" height="500" fill="url(#milkyBand)" />
          {[
            [95, 55], [175, 92], [260, 48], [390, 80], [495, 42], [585, 110], [675, 62], [745, 98], [130, 145], [440, 128], [625, 165],
          ].map(([cx, cy], idx) => (
            <circle key={idx} cx={cx} cy={cy} r={idx % 3 === 0 ? 1.8 : 1.1} fill="#F8FAFC" fillOpacity="0.85" />
          ))}
          {/* Andes volcanic ridge */}
          <path d="M0 355 L140 315 L290 342 L440 285 L610 330 L800 295 L800 500 L0 500 Z" fill="#1C191E" />
          <path d="M0 390 L260 375 L520 388 L800 372 L800 500 L0 500 Z" fill="#121014" />
          {/* Radio telescope array */}
          {[
            { x: 215, y: 382, s: 1.08 },
            { x: 470, y: 372, s: 0.8 },
            { x: 655, y: 378, s: 0.56 },
          ].map((d, i) => (
            <g key={i} transform={`translate(${d.x},${d.y}) scale(${d.s})`}>
              <rect x="-14" y="0" width="28" height="60" fill="#64748B" />
              <path d="M-82 -58 Q0 14 82 -58 Z" fill="#E2E8F0" stroke="#94A3B8" strokeWidth="2" />
              <path d="M-68 -58 Q0 0 68 -58" fill="none" stroke="#CBD5E1" strokeWidth="1" />
              <line x1="0" y1="-22" x2="0" y2="-98" stroke="#475569" strokeWidth="3.5" />
              <circle cx="0" cy="-98" r="4.5" fill="#E52D2D" />
            </g>
          ))}
        </svg>
      );

    case 'plate-symphony':
      return (
        <svg viewBox="0 0 800 500" className="h-full w-full object-cover" preserveAspectRatio="xMidYMid slice">
          <defs>
            <linearGradient id="viennaHall" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#140D09" />
              <stop offset="65%" stopColor="#2A1A10" />
              <stop offset="100%" stopColor="#120B07" />
            </linearGradient>
            <radialGradient id="stageGlow" cx="50%" cy="32%" r="55%">
              <stop offset="0%" stopColor="#F59E0B" stopOpacity="0.45" />
              <stop offset="55%" stopColor="#B45309" stopOpacity="0.16" />
              <stop offset="100%" stopColor="#140D09" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width="800" height="500" fill="url(#viennaHall)" />
          <rect width="800" height="500" fill="url(#stageGlow)" />
          {/* Pipe organ vertical flutes */}
          {Array.from({ length: 18 }).map((_, i) => {
            const h = 110 - Math.abs(8.5 - i) * 6;
            return (
              <rect
                key={i}
                x={260 + i * 16}
                y={135 - h * 0.4}
                width="9"
                height={h}
                fill="#D97706"
                fillOpacity="0.38"
              />
            );
          })}
          {/* Suspended timber acoustic canopies */}
          {[0, 1, 2, 3, 4].map((i) => (
            <polygon
              key={i}
              points={`${80 + i * 138},32 ${198 + i * 138},32 ${182 + i * 138},98 ${96 + i * 138},98`}
              fill="#92400E"
              fillOpacity={0.62}
              stroke="#FBBF24"
              strokeOpacity="0.35"
              strokeWidth="1"
            />
          ))}
          {/* Stage deck & orchestra silhouettes */}
          <rect x="0" y="365" width="800" height="135" fill="#1C120B" />
          <line x1="0" y1="365" x2="800" y2="365" stroke="#D97706" strokeOpacity="0.5" strokeWidth="2" />
          {[150, 275, 405, 535, 650].map((x, idx) => (
            <g key={idx} transform={`translate(${x}, 310)`}>
              <ellipse cx="0" cy="-24" rx="12" ry="14" fill="#090604" />
              <path d="M-21 62 L-14 -4 L14 -4 L21 62 Z" fill="#090604" />
              <rect x="22" y="-6" width="20" height="14" fill="#FEF3C7" fillOpacity="0.72" />
              <line x1="32" y1="8" x2="32" y2="62" stroke="#451A03" strokeWidth="2.5" />
            </g>
          ))}
        </svg>
      );

    case 'plate-stadium':
      return (
        <svg viewBox="0 0 800 500" className="h-full w-full object-cover" preserveAspectRatio="xMidYMid slice">
          <defs>
            <linearGradient id="nightPitch" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#09101E" />
              <stop offset="60%" stopColor="#16233B" />
              <stop offset="100%" stopColor="#7F1D1D" />
            </linearGradient>
          </defs>
          <rect width="800" height="500" fill="url(#nightPitch)" />
          {/* Stadium upper bowl */}
          <path d="M0 175 Q400 120 800 175 L800 310 L0 310 Z" fill="#1E293B" fillOpacity="0.65" />
          {/* Floodlight towers & mist cones */}
          <polygon points="150,36 410,360 190,360" fill="#F8FAFC" fillOpacity="0.14" />
          <polygon points="650,36 600,360 360,360" fill="#F8FAFC" fillOpacity="0.14" />
          <rect x="122" y="28" width="54" height="16" fill="#FFFFFF" />
          <rect x="624" y="28" width="54" height="16" fill="#FFFFFF" />
          {/* Vulcanised red track lanes */}
          <polygon points="0,310 800,290 800,500 0,500" fill="#881D1D" />
          {[0, 1, 2, 3, 4, 5].map((lane) => (
            <line
              key={lane}
              x1="0"
              y1={332 + lane * 28}
              x2="800"
              y2={310 + lane * 29}
              stroke="#FECACA"
              strokeOpacity="0.58"
              strokeWidth="2"
            />
          ))}
          <line x1="470" y1="298" x2="545" y2="500" stroke="#FFFFFF" strokeWidth="4.5" />
          {/* Sprinter silhouettes */}
          {[
            { x: 455, y: 365 },
            { x: 392, y: 395 },
            { x: 335, y: 428 },
          ].map((r, i) => (
            <g key={i} transform={`translate(${r.x}, ${r.y})`}>
              <circle cx="8" cy="-34" r="7" fill="#0F172A" />
              <path d="M0 -24 L14 -8 L6 18 L-10 14 Z" fill="#0F172A" />
              <line x1="6" y1="14" x2="22" y2="36" stroke="#0F172A" strokeWidth="5" strokeLinecap="round" />
              <line x1="-2" y1="14" x2="-18" y2="34" stroke="#0F172A" strokeWidth="5" strokeLinecap="round" />
            </g>
          ))}
        </svg>
      );

    case 'plate-maritime':
      return (
        <svg viewBox="0 0 800 450" className="h-full w-full object-cover" preserveAspectRatio="xMidYMid slice">
          <rect width="800" height="450" fill="#0B1929" />
          {Array.from({ length: 12 }).map((_, i) => (
            <line key={`v-${i}`} x1={i * 70} y1="0" x2={i * 70} y2="450" stroke="#1E3A5F" strokeWidth="1" />
          ))}
          {Array.from({ length: 8 }).map((_, i) => (
            <line key={`h-${i}`} x1="0" y1={i * 65} x2="800" y2={i * 65} stroke="#1E3A5F" strokeWidth="1" />
          ))}
          {/* Quay wall & container stacks */}
          <rect x="0" y="205" width="530" height="150" fill="#1E293B" stroke="#475569" strokeWidth="2" />
          <rect x="35" y="228" width="90" height="28" fill="#BB1919" />
          <rect x="140" y="228" width="90" height="28" fill="#334155" />
          <rect x="245" y="228" width="90" height="28" fill="#0284C7" />
          <rect x="35" y="268" width="120" height="28" fill="#475569" />
          <rect x="170" y="268" width="120" height="28" fill="#D97706" />
          <rect x="305" y="268" width="105" height="28" fill="#0F766E" />
          {/* Gantry crane + solar shadow azimuth */}
          <polygon points="370,218 425,158 440,158 385,218" fill="#000000" fillOpacity="0.52" />
          <rect x="355" y="212" width="56" height="12" fill="#E2E8F0" />
          {/* Cargo vessel + wake */}
          <polygon points="560,145 738,145 764,172 738,198 560,198" fill="#334155" stroke="#94A3B8" strokeWidth="1.5" />
          <rect x="585" y="156" width="95" height="32" fill="#B91C1C" />
          <path d="M555 172 L495 155 M555 172 L495 189" stroke="#38BDF8" strokeOpacity="0.4" strokeWidth="2" />
          <circle cx="385" cy="215" r="50" fill="none" stroke="#E52D2D" strokeWidth="1.5" strokeDasharray="4 4" />
        </svg>
      );

    case 'plate-markets':
      return (
        <svg viewBox="0 0 800 500" className="h-full w-full object-cover" preserveAspectRatio="xMidYMid slice">
          <defs>
            <linearGradient id="ecbDawn" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#0F172A" />
              <stop offset="60%" stopColor="#1E293B" />
              <stop offset="100%" stopColor="#334155" />
            </linearGradient>
          </defs>
          <rect width="800" height="500" fill="url(#ecbDawn)" />
          {/* Glass tower curtain-wall reflection */}
          {Array.from({ length: 12 }).map((_, c) => (
            <line key={c} x1={c * 72} y1="0" x2={c * 72 - 30} y2="500" stroke="#475569" strokeOpacity="0.38" strokeWidth="1.5" />
          ))}
          {Array.from({ length: 7 }).map((_, r) => (
            <line key={r} x1="0" y1={r * 75} x2="800" y2={r * 75} stroke="#475569" strokeOpacity="0.38" strokeWidth="1.5" />
          ))}
          {/* Twin glass tower silhouettes */}
          <polygon points="110,500 185,95 295,120 265,500" fill="#0F172A" fillOpacity="0.7" stroke="#64748B" />
          <polygon points="295,500 340,70 465,98 425,500" fill="#1E293B" fillOpacity="0.8" stroke="#94A3B8" />
          {/* Rate corridor overlay curve */}
          <polyline
            points="40,380 180,350 310,365 445,260 580,275 740,175"
            fill="none"
            stroke="#E52D2D"
            strokeWidth="4"
          />
          <circle cx="580" cy="275" r="7" fill="#FFFFFF" stroke="#E52D2D" strokeWidth="3" />
        </svg>
      );

    case 'plate-lagos-market':
      return (
        <svg viewBox="0 0 800 500" className="h-full w-full object-cover" preserveAspectRatio="xMidYMid slice">
          <defs>
            <linearGradient id="lagosSun" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#1D4ED8" />
              <stop offset="55%" stopColor="#F59E0B" stopOpacity="0.78" />
              <stop offset="100%" stopColor="#7C2D12" />
            </linearGradient>
          </defs>
          <rect width="800" height="500" fill="url(#lagosSun)" />
          <circle cx="625" cy="115" r="46" fill="#FEF3C7" fillOpacity="0.88" />
          {/* Market workshop rooftops with tilted solar arrays */}
          <rect x="0" y="340" width="800" height="160" fill="#1C1917" />
          {[45, 285, 525].map((x, idx) => (
            <g key={idx} transform={`translate(${x}, 240)`}>
              <rect x="0" y="45" width="215" height="95" fill="#292524" stroke="#44403C" />
              {/* Corrugated roof & solar panels */}
              <polygon points="-10,45 110,12 225,45" fill="#44403C" />
              <polygon points="30,36 108,16 185,36 108,52" fill="#0F172A" stroke="#38BDF8" strokeWidth="1.5" />
              {/* Shopfront warm light */}
              <rect x="26" y="72" width="64" height="56" fill="#F59E0B" fillOpacity="0.45" />
              <rect x="115" y="72" width="72" height="56" fill="#0284C7" fillOpacity="0.3" />
            </g>
          ))}
        </svg>
      );

    case 'plate-kelp-coast':
      return (
        <svg viewBox="0 0 800 500" className="h-full w-full object-cover" preserveAspectRatio="xMidYMid slice">
          <defs>
            <linearGradient id="capeOcean" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#0C4A6E" />
              <stop offset="48%" stopColor="#06374A" />
              <stop offset="100%" stopColor="#021923" />
            </linearGradient>
          </defs>
          <rect width="800" height="500" fill="url(#capeOcean)" />
          {/* Cape peninsula cliffs in distance */}
          <path d="M0 115 L195 75 L340 105 L440 135 L0 145 Z" fill="#1E293B" fillOpacity="0.7" />
          {/* Underwater sunlight shafts */}
          <polygon points="250,130 330,130 220,500 90,500" fill="#38BDF8" fillOpacity="0.1" />
          <polygon points="480,130 570,130 490,500 360,500" fill="#2DD4BF" fillOpacity="0.1" />
          {/* Towering Atlantic kelp fronds */}
          {[120, 235, 365, 495, 620, 710].map((x, idx) => (
            <path
              key={idx}
              d={`M${x} 500 Q${x - 35} 375 ${x + 22} 250 T${x - 14} 125`}
              fill="none"
              stroke={idx % 2 === 0 ? '#0D9488' : '#14B8A6'}
              strokeOpacity={0.55}
              strokeWidth={14 - idx}
              strokeLinecap="round"
            />
          ))}
          <ellipse cx="420" cy="145" rx="220" ry="20" fill="none" stroke="#7DD3FC" strokeOpacity="0.45" strokeWidth="1.5" />
        </svg>
      );

    case 'plate-desalination':
      return (
        <svg viewBox="0 0 800 500" className="h-full w-full object-cover" preserveAspectRatio="xMidYMid slice">
          <defs>
            <linearGradient id="omanSky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#1E3A5F" />
              <stop offset="52%" stopColor="#EA580C" stopOpacity="0.6" />
              <stop offset="100%" stopColor="#FBBF24" stopOpacity="0.45" />
            </linearGradient>
          </defs>
          <rect width="800" height="500" fill="url(#omanSky)" />
          <circle cx="595" cy="130" r="48" fill="#FEF08A" fillOpacity="0.88" />
          {/* Coastal Gulf water */}
          <rect x="0" y="295" width="800" height="75" fill="#0E7490" fillOpacity="0.72" />
          {/* Shoreline & solar thermal mirrors */}
          <rect x="0" y="355" width="800" height="145" fill="#292524" />
          {[0, 1, 2].map((row) => (
            <polygon
              key={row}
              points={`${60 + row * 40},${365 + row * 38} ${660 + row * 25},${342 + row * 38} ${700 + row * 25},${382 + row * 38} ${100 + row * 40},${405 + row * 38}`}
              fill="#0F172A"
              stroke="#38BDF8"
              strokeOpacity="0.55"
              strokeWidth="1.5"
            />
          ))}
          {/* Reverse osmosis dome tanks */}
          <rect x="590" y="275" width="120" height="70" rx="6" fill="#CBD5E1" stroke="#64748B" strokeWidth="2" />
          <ellipse cx="650" cy="275" rx="60" ry="14" fill="#E2E8F0" />
        </svg>
      );

    case 'plate-lunar-laser':
      return (
        <svg viewBox="0 0 800 500" className="h-full w-full object-cover" preserveAspectRatio="xMidYMid slice">
          <defs>
            <linearGradient id="cislunar" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#030712" />
              <stop offset="65%" stopColor="#111827" />
              <stop offset="100%" stopColor="#1E293B" />
            </linearGradient>
          </defs>
          <rect width="800" height="500" fill="url(#cislunar)" />
          {/* Crescent Moon */}
          <circle cx="620" cy="120" r="64" fill="#E2E8F0" />
          <circle cx="642" cy="108" r="60" fill="#0B111E" />
          {/* Optical receiver dome */}
          <path d="M0 410 L800 390 L800 500 L0 500 Z" fill="#1F2937" />
          <path d="M165 405 Q245 255 325 405 Z" fill="#CBD5E1" stroke="#64748B" strokeWidth="2" />
          <rect x="175" y="395" width="140" height="22" fill="#475569" />
          {/* Infrared laser downlink beam */}
          <line x1="258" y1="312" x2="612" y2="165" stroke="#38BDF8" strokeWidth="3" strokeOpacity="0.85" />
          <line x1="258" y1="312" x2="612" y2="165" stroke="#BAE6FD" strokeWidth="1" />
          <circle cx="612" cy="165" r="6" fill="#38BDF8" />
        </svg>
      );

    case 'plate-coral-reef':
    default:
      return (
        <svg viewBox="0 0 800 500" className="h-full w-full object-cover" preserveAspectRatio="xMidYMid slice">
          <defs>
            <linearGradient id="reefLagoon" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#0284C7" />
              <stop offset="45%" stopColor="#0E7490" />
              <stop offset="100%" stopColor="#064E3B" />
            </linearGradient>
          </defs>
          <rect width="800" height="500" fill="url(#reefLagoon)" />
          {/* Coral reef shelf contours */}
          <ellipse cx="320" cy="330" rx="260" ry="95" fill="#14B8A6" fillOpacity="0.28" />
          <ellipse cx="480" cy="275" rx="190" ry="70" fill="#2DD4BF" fillOpacity="0.24" />
          <ellipse cx="395" cy="295" rx="140" ry="50" fill="#F59E0B" fillOpacity="0.22" />
          {/* Autonomous solar survey catamaran */}
          <g transform="translate(360, 175)">
            <rect x="0" y="18" width="92" height="10" rx="4" fill="#F8FAFC" />
            <rect x="8" y="4" width="76" height="14" fill="#0F172A" stroke="#38BDF8" strokeWidth="1.5" />
            <line x1="46" y1="4" x2="46" y2="-22" stroke="#F8FAFC" strokeWidth="2.5" />
            <circle cx="46" cy="-22" r="4" fill="#E52D2D" />
          </g>
          {/* Thermal sensor scan ring */}
          <ellipse cx="406" cy="195" rx="145" ry="34" fill="none" stroke="#E0F2FE" strokeOpacity="0.55" strokeDasharray="5 5" strokeWidth="1.5" />
        </svg>
      );
  }
};
