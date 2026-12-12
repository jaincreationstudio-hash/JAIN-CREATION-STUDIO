import React from 'react';
import { FloorPlanId } from '../data/studioData';

interface FloorPlanCanvasProps {
  planId: FloorPlanId;
  compact?: boolean;
  className?: string;
}

const PLAN_META: Record<
  FloorPlanId,
  {
    drawingNo: string;
    title: string;
    plot: string;
    roadLabel: string;
    roadEdge: 'top' | 'bottom' | 'left' | 'right';
    northRotation: number;
    scale: string;
  }
> = {
  'aranya-40x60-east': {
    drawingNo: 'A-101',
    title: 'ARANYA COURTYARD VILLA — GROUND FLOOR PLAN',
    plot: "40'-0\" × 60'-0\" PLOT",
    roadLabel: "40'-0\" WIDE ROAD (EAST)",
    roadEdge: 'right',
    northRotation: 0,
    scale: '1 : 100',
  },
  'vana-30x40-north': {
    drawingNo: 'A-102',
    title: 'VANA URBAN RESIDENCE — GROUND & LIVING PLAN',
    plot: "30'-0\" × 40'-0\" PLOT",
    roadLabel: "30'-0\" WIDE ROAD (NORTH)",
    roadEdge: 'top',
    northRotation: 0,
    scale: '1 : 75',
  },
  'surya-50x80-west': {
    drawingNo: 'A-201',
    title: 'SURYA BUSINESS PAVILION — TYPICAL STUDIO LEVEL',
    plot: "50'-0\" × 80'-0\" PLOT",
    roadLabel: "60'-0\" WIDE ROAD (WEST)",
    roadEdge: 'left',
    northRotation: 0,
    scale: '1 : 120',
  },
  'ananda-60x90-south': {
    drawingNo: 'A-104',
    title: 'ANANDA GARDEN HOUSE — PAVILION & WATER COURT',
    plot: "60'-0\" × 90'-0\" PLOT",
    roadLabel: "40'-0\" WIDE ROAD (SOUTH)",
    roadEdge: 'bottom',
    northRotation: 0,
    scale: '1 : 125',
  },
  'prana-45x70-north': {
    drawingNo: 'A-202',
    title: 'PRANA DESIGN KENDRA — GALLERY & OFFICE PLATE',
    plot: "45'-0\" × 70'-0\" PLOT",
    roadLabel: "50'-0\" WIDE ROAD (NORTH)",
    roadEdge: 'top',
    northRotation: 0,
    scale: '1 : 100',
  },
  'section-atrium-detail': {
    drawingNo: 'S-301',
    title: 'JAIN CREATION STUDIOS — PASSIVE DAYLIGHT SECTION A-A',
    plot: 'LONGITUDINAL STUDY',
    roadLabel: 'NATURAL VENTILATION & SOLAR GEOMETRY',
    roadEdge: 'bottom',
    northRotation: 0,
    scale: '1 : 80',
  },
};

export const FloorPlanCanvas: React.FC<FloorPlanCanvasProps> = ({
  planId,
  compact = false,
  className = '',
}) => {
  const meta = PLAN_META[planId];

  return (
    <div
      className={`relative w-full h-full bg-[#191613] text-[#F2EEE8] select-none overflow-hidden ${className}`}
      role="img"
      aria-label={`${meta.title} (${meta.plot})`}
    >
      <svg
        viewBox="0 0 800 600"
        className="w-full h-full block"
        preserveAspectRatio="xMidYMid meet"
      >
        <defs>
          {/* Fine architectural drafting grid */}
          <pattern id={`grid-sm-${planId}`} width="20" height="20" patternUnits="userSpaceOnUse">
            <path
              d="M 20 0 L 0 0 0 20"
              fill="none"
              stroke="rgba(242,238,232,0.035)"
              strokeWidth="0.75"
            />
          </pattern>
          <pattern id={`grid-lg-${planId}`} width="100" height="100" patternUnits="userSpaceOnUse">
            <rect width="100" height="100" fill={`url(#grid-sm-${planId})`} />
            <path
              d="M 100 0 L 0 0 0 100"
              fill="none"
              stroke="rgba(242,238,232,0.075)"
              strokeWidth="1"
            />
          </pattern>
          {/* Diagonal hatch for landscape / courtyard */}
          <pattern
            id={`hatch-${planId}`}
            width="8"
            height="8"
            patternUnits="userSpaceOnUse"
            patternTransform="rotate(45)"
          >
            <line x1="0" y1="0" x2="0" y2="8" stroke="rgba(192,122,88,0.22)" strokeWidth="1" />
          </pattern>
          {/* Water ripple hatch */}
          <pattern id={`water-${planId}`} width="14" height="10" patternUnits="userSpaceOnUse">
            <path
              d="M 0 5 Q 3.5 3 7 5 T 14 5"
              fill="none"
              stroke="rgba(214,224,229,0.26)"
              strokeWidth="0.9"
            />
          </pattern>
        </defs>

        {/* Drafting sheet background */}
        <rect width="800" height="600" fill="#191613" />
        <rect width="800" height="600" fill={`url(#grid-lg-${planId})`} />

        {/* Outer technical drawing border */}
        <rect
          x="18"
          y="18"
          width="764"
          height="564"
          fill="none"
          stroke="rgba(242,238,232,0.16)"
          strokeWidth="1"
        />

        {/* Specific architectural plan content */}
        {planId === 'aranya-40x60-east' && <AranyaPlan hatchId={`hatch-${planId}`} waterId={`water-${planId}`} />}
        {planId === 'vana-30x40-north' && <VanaPlan hatchId={`hatch-${planId}`} />}
        {planId === 'surya-50x80-west' && <TerracottaPlan hatchId={`hatch-${planId}`} />}
        {planId === 'ananda-60x90-south' && <SolsticePlan hatchId={`hatch-${planId}`} waterId={`water-${planId}`} />}
        {planId === 'prana-45x70-north' && <KoraAtriumPlan hatchId={`hatch-${planId}`} />}
        {planId === 'section-atrium-detail' && <SectionStudy hatchId={`hatch-${planId}`} />}

        {/* Road indicator strip */}
        {!compact && meta.roadEdge === 'right' && (
          <g>
            <line x1="712" y1="78" x2="712" y2="486" stroke="#C07A58" strokeWidth="1.5" strokeDasharray="6 4" />
            <text
              x="736"
              y="282"
              fill="#C07A58"
              fontSize="10.5"
              fontFamily="JetBrains Mono, monospace"
              letterSpacing="2.4"
              textAnchor="middle"
              transform="rotate(-90 736 282)"
            >
              {meta.roadLabel}
            </text>
          </g>
        )}
        {!compact && meta.roadEdge === 'left' && (
          <g>
            <line x1="88" y1="78" x2="88" y2="486" stroke="#C07A58" strokeWidth="1.5" strokeDasharray="6 4" />
            <text
              x="64"
              y="282"
              fill="#C07A58"
              fontSize="10.5"
              fontFamily="JetBrains Mono, monospace"
              letterSpacing="2.4"
              textAnchor="middle"
              transform="rotate(-90 64 282)"
            >
              {meta.roadLabel}
            </text>
          </g>
        )}
        {!compact && meta.roadEdge === 'top' && (
          <g>
            <line x1="120" y1="68" x2="680" y2="68" stroke="#C07A58" strokeWidth="1.5" strokeDasharray="6 4" />
            <text
              x="400"
              y="54"
              fill="#C07A58"
              fontSize="10.5"
              fontFamily="JetBrains Mono, monospace"
              letterSpacing="2.4"
              textAnchor="middle"
            >
              {meta.roadLabel}
            </text>
          </g>
        )}
        {!compact && meta.roadEdge === 'bottom' && (
          <g>
            <line x1="120" y1="498" x2="680" y2="498" stroke="#C07A58" strokeWidth="1.5" strokeDasharray="6 4" />
            <text
              x="400"
              y="518"
              fill="#C07A58"
              fontSize="10.5"
              fontFamily="JetBrains Mono, monospace"
              letterSpacing="2.4"
              textAnchor="middle"
            >
              {meta.roadLabel}
            </text>
          </g>
        )}

        {/* North compass */}
        {!compact && planId !== 'section-atrium-detail' && (
          <g transform="translate(744, 62)">
            <circle cx="0" cy="0" r="18" fill="rgba(21,18,15,0.85)" stroke="rgba(242,238,232,0.28)" strokeWidth="1" />
            <polygon points="0,-13 4.5,2 0,-1 -4.5,2" fill="#C07A58" />
            <polygon points="0,13 4.5,2 0,-1 -4.5,2" fill="rgba(242,238,232,0.3)" />
            <text
              x="0"
              y="-22"
              fill="#F2EEE8"
              fontSize="9"
              fontFamily="JetBrains Mono, monospace"
              textAnchor="middle"
              letterSpacing="1"
            >
              N
            </text>
          </g>
        )}

        {/* Title block at bottom */}
        {!compact && (
          <g transform="translate(18, 534)">
            <rect width="764" height="48" fill="rgba(21,18,15,0.92)" stroke="rgba(242,238,232,0.16)" strokeWidth="1" />
            <line x1="88" y1="0" x2="88" y2="48" stroke="rgba(242,238,232,0.16)" strokeWidth="1" />
            <line x1="560" y1="0" x2="560" y2="48" stroke="rgba(242,238,232,0.16)" strokeWidth="1" />
            <line x1="668" y1="0" x2="668" y2="48" stroke="rgba(242,238,232,0.16)" strokeWidth="1" />

            <text x="16" y="20" fill="rgba(242,238,232,0.45)" fontSize="8.5" fontFamily="JetBrains Mono, monospace" letterSpacing="1.4">
              SHEET
            </text>
            <text x="16" y="36" fill="#C07A58" fontSize="13" fontFamily="JetBrains Mono, monospace" fontWeight="500">
              {meta.drawingNo}
            </text>

            <text x="104" y="20" fill="rgba(242,238,232,0.45)" fontSize="8.5" fontFamily="JetBrains Mono, monospace" letterSpacing="1.4">
              ARCHITECTURAL DRAWING
            </text>
            <text x="104" y="36" fill="#F2EEE8" fontSize="11.5" fontFamily="Inter Tight, sans-serif" letterSpacing="0.8" fontWeight="500">
              {meta.title}
            </text>

            <text x="574" y="20" fill="rgba(242,238,232,0.45)" fontSize="8.5" fontFamily="JetBrains Mono, monospace" letterSpacing="1.4">
              SITE
            </text>
            <text x="574" y="36" fill="#F2EEE8" fontSize="10" fontFamily="JetBrains Mono, monospace">
              {meta.plot.replace(' PLOT', '')}
            </text>

            <text x="682" y="20" fill="rgba(242,238,232,0.45)" fontSize="8.5" fontFamily="JetBrains Mono, monospace" letterSpacing="1.4">
              SCALE
            </text>
            <text x="682" y="36" fill="#F2EEE8" fontSize="11" fontFamily="JetBrains Mono, monospace">
              {meta.scale}
            </text>
          </g>
        )}
      </svg>
    </div>
  );
};

/* 1. Aranya Courtyard Villa (40 x 60 East-Facing) */
function AranyaPlan({ hatchId, waterId }: { hatchId: string; waterId: string }) {
  return (
    <g transform="translate(105, 86)">
      {/* Plot setback boundary */}
      <rect x="0" y="0" width="560" height="390" fill="none" stroke="rgba(242,238,232,0.2)" strokeDasharray="5 5" strokeWidth="1" />

      {/* Dimension lines */}
      <g stroke="rgba(242,238,232,0.42)" strokeWidth="0.9" fill="#EDE3D8" fontSize="10" fontFamily="JetBrains Mono, monospace">
        <line x1="0" y1="-18" x2="560" y2="-18" />
        <line x1="0" y1="-23" x2="0" y2="-13" />
        <line x1="560" y1="-23" x2="560" y2="-13" />
        <text x="280" y="-24" textAnchor="middle" stroke="none">60&apos;-0&quot; DEPTH</text>

        <line x1="-22" y1="0" x2="-22" y2="390" />
        <line x1="-27" y1="0" x2="-17" y2="0" />
        <line x1="-27" y1="390" x2="-17" y2="390" />
        <text x="-30" y="195" textAnchor="middle" stroke="none" transform="rotate(-90 -30 195)">40&apos;-0&quot; WIDTH</text>
      </g>

      {/* Lap pool & east entry garden */}
      <rect x="442" y="22" width="96" height="142" fill={`url(#water-${waterId.replace('water-', '')})`} stroke="rgba(214,224,229,0.5)" strokeWidth="1.2" />
      <text x="490" y="92" fill="#D6E0E5" fontSize="9" fontFamily="JetBrains Mono, monospace" textAnchor="middle">LAP POOL</text>
      <text x="490" y="106" fill="rgba(214,224,229,0.65)" fontSize="8" fontFamily="JetBrains Mono, monospace" textAnchor="middle">10&apos; × 24&apos;</text>

      {/* Car Porch / East Entry */}
      <rect x="442" y="210" width="96" height="156" fill={`url(#${hatchId})`} stroke="rgba(242,238,232,0.28)" strokeWidth="1" />
      <text x="490" y="286" fill="#F2EEE8" fontSize="9.5" fontFamily="JetBrains Mono, monospace" textAnchor="middle">ENTRY COURT</text>
      <text x="490" y="300" fill="rgba(242,238,232,0.55)" fontSize="8" fontFamily="JetBrains Mono, monospace" textAnchor="middle">&amp; CAR PORCH</text>

      {/* Main building structural walls */}
      <rect x="34" y="22" width="408" height="344" fill="rgba(242,238,232,0.025)" stroke="#F2EEE8" strokeWidth="3.5" />

      {/* Central Sky-Lit Courtyard */}
      <rect x="176" y="122" width="118" height="134" fill={`url(#${hatchId})`} stroke="#C07A58" strokeWidth="1.4" />
      <circle cx="235" cy="189" r="22" fill="none" stroke="#C07A58" strokeWidth="1" strokeDasharray="3 2" />
      <text x="235" y="186" fill="#EDE3D8" fontSize="9" fontFamily="JetBrains Mono, monospace" textAnchor="middle">SKY-LIT</text>
      <text x="235" y="199" fill="#C07A58" fontSize="8.5" fontFamily="JetBrains Mono, monospace" textAnchor="middle">COURTYARD</text>

      {/* Interior Partition Walls */}
      <g stroke="#F2EEE8" strokeWidth="2.2">
        <line x1="176" y1="22" x2="176" y2="366" />
        <line x1="294" y1="22" x2="294" y2="122" />
        <line x1="294" y1="256" x2="294" y2="366" />
        <line x1="34" y1="194" x2="176" y2="194" />
        <line x1="294" y1="194" x2="442" y2="194" />
      </g>

      {/* Staircase flights */}
      <g stroke="rgba(242,238,232,0.6)" strokeWidth="1">
        {[0, 1, 2, 3, 4, 5, 6, 7].map((step) => (
          <line key={step} x1={186 + step * 12} y1="278" x2={186 + step * 12} y2="348" />
        ))}
        <line x1="186" y1="313" x2="278" y2="313" stroke="#C07A58" strokeWidth="1.2" />
        <polygon points="278,313 271,309 271,317" fill="#C07A58" />
      </g>

      {/* Living sofa & dining table schematic */}
      <rect x="322" y="232" width="84" height="24" rx="2" fill="none" stroke="rgba(242,238,232,0.4)" strokeWidth="1" />
      <rect x="336" y="274" width="54" height="28" rx="2" fill="none" stroke="rgba(242,238,232,0.35)" strokeWidth="1" />
      <rect x="322" y="64" width="84" height="44" rx="2" fill="none" stroke="rgba(242,238,232,0.38)" strokeWidth="1" />

      {/* Room labels */}
      <g fill="#F2EEE8" fontFamily="Inter Tight, sans-serif" textAnchor="middle">
        <text x="105" y="102" fontSize="11" fontWeight="500">MASTER SUITE</text>
        <text x="105" y="118" fontSize="9" fill="rgba(242,238,232,0.55)" fontFamily="JetBrains Mono, monospace">16&apos;-0&quot; × 14&apos;-6&quot;</text>

        <text x="105" y="276" fontSize="11" fontWeight="500">GUEST SUITE</text>
        <text x="105" y="292" fontSize="9" fill="rgba(242,238,232,0.55)" fontFamily="JetBrains Mono, monospace">15&apos;-0&quot; × 13&apos;-6&quot;</text>

        <text x="235" y="72" fontSize="10.5" fontWeight="500">KITCHEN</text>
        <text x="235" y="87" fontSize="8.5" fill="rgba(242,238,232,0.55)" fontFamily="JetBrains Mono, monospace">12&apos;-0&quot; × 11&apos;-0&quot;</text>

        <text x="368" y="138" fontSize="11" fontWeight="500">DINING PAVILION</text>
        <text x="368" y="153" fontSize="9" fill="rgba(242,238,232,0.55)" fontFamily="JetBrains Mono, monospace">15&apos;-6&quot; × 14&apos;-0&quot;</text>

        <text x="368" y="330" fontSize="11" fontWeight="500">DOUBLE-HT LIVING</text>
        <text x="368" y="345" fontSize="9" fill="rgba(242,238,232,0.55)" fontFamily="JetBrains Mono, monospace">16&apos;-0&quot; × 18&apos;-0&quot;</text>
      </g>

      {/* Main East Entrance Arrow */}
      <path d="M 464 252 L 434 252" stroke="#C07A58" strokeWidth="2" />
      <polygon points="434,252 442,247 442,257" fill="#C07A58" />
    </g>
  );
}

/* 2. Vana Urban Residence (30 x 40 North-Facing) */
function VanaPlan({ hatchId }: { hatchId: string }) {
  return (
    <g transform="translate(215, 96)">
      <rect x="0" y="0" width="370" height="404" fill="none" stroke="rgba(242,238,232,0.2)" strokeDasharray="5 5" strokeWidth="1" />

      <g stroke="rgba(242,238,232,0.42)" strokeWidth="0.9" fill="#EDE3D8" fontSize="10" fontFamily="JetBrains Mono, monospace">
        <line x1="0" y1="422" x2="370" y2="422" />
        <text x="185" y="438" textAnchor="middle" stroke="none">30&apos;-0&quot; NORTH FRONTAGE</text>
        <line x1="-22" y1="0" x2="-22" y2="404" />
        <text x="-30" y="202" textAnchor="middle" stroke="none" transform="rotate(-90 -30 202)">40&apos;-0&quot; DEPTH</text>
      </g>

      {/* North planted verandah */}
      <rect x="24" y="18" width="322" height="58" fill={`url(#${hatchId})`} stroke="rgba(192,122,88,0.45)" strokeWidth="1.2" />
      <text x="185" y="50" fill="#EDE3D8" fontSize="9.5" fontFamily="JetBrains Mono, monospace" textAnchor="middle">
        TIMBER LOUVER VERANDAH &amp; PLANTER
      </text>

      {/* Main Structure */}
      <rect x="24" y="76" width="322" height="296" fill="rgba(242,238,232,0.025)" stroke="#F2EEE8" strokeWidth="3.5" />

      {/* Internal Walls */}
      <g stroke="#F2EEE8" strokeWidth="2.2">
        <line x1="186" y1="76" x2="186" y2="232" />
        <line x1="24" y1="232" x2="346" y2="232" />
        <line x1="210" y1="232" x2="210" y2="372" />
      </g>

      {/* Staircase */}
      <g stroke="rgba(242,238,232,0.55)" strokeWidth="1">
        {[0, 1, 2, 3, 4, 5, 6].map((i) => (
          <line key={i} x1="26" y1={164 + i * 10} x2="96" y2={164 + i * 10} />
        ))}
        <line x1="61" y1="164" x2="61" y2="226" stroke="#C07A58" strokeWidth="1.2" />
      </g>

      {/* Pocket Rear Garden */}
      <rect x="24" y="372" width="322" height="22" fill={`url(#${hatchId})`} stroke="rgba(242,238,232,0.22)" strokeWidth="1" />

      {/* Furniture */}
      <rect x="212" y="108" width="108" height="26" rx="2" fill="none" stroke="rgba(242,238,232,0.38)" strokeWidth="1" />
      <rect x="234" y="152" width="66" height="32" rx="2" fill="none" stroke="rgba(242,238,232,0.34)" strokeWidth="1" />

      {/* Room labels */}
      <g fill="#F2EEE8" fontFamily="Inter Tight, sans-serif" textAnchor="middle">
        <text x="108" y="122" fontSize="11" fontWeight="500">FOYER &amp; STAIR</text>
        <text x="108" y="137" fontSize="8.5" fill="rgba(242,238,232,0.55)" fontFamily="JetBrains Mono, monospace">12&apos;-6&quot; × 14&apos;-0&quot;</text>

        <text x="266" y="206" fontSize="11" fontWeight="500">LIVING LOUNGE</text>
        <text x="266" y="220" fontSize="8.5" fill="rgba(242,238,232,0.55)" fontFamily="JetBrains Mono, monospace">14&apos;-0&quot; × 15&apos;-6&quot;</text>

        <text x="116" y="302" fontSize="11" fontWeight="500">MASTER BEDROOM</text>
        <text x="116" y="317" fontSize="8.5" fill="rgba(242,238,232,0.55)" fontFamily="JetBrains Mono, monospace">15&apos;-0&quot; × 13&apos;-0&quot;</text>

        <text x="278" y="302" fontSize="11" fontWeight="500">KITCHEN &amp; DINING</text>
        <text x="278" y="317" fontSize="8.5" fill="rgba(242,238,232,0.55)" fontFamily="JetBrains Mono, monospace">11&apos;-6&quot; × 13&apos;-0&quot;</text>
      </g>

      {/* North Entry Arrow */}
      <path d="M 134 4 L 134 34" stroke="#C07A58" strokeWidth="2" />
      <polygon points="134,34 129,26 139,26" fill="#C07A58" />
    </g>
  );
}

/* 3. The Terracotta Pavilion (50 x 80 West-Facing Commercial) */
function TerracottaPlan({ hatchId }: { hatchId: string }) {
  return (
    <g transform="translate(120, 88)">
      <rect x="0" y="0" width="580" height="384" fill="none" stroke="rgba(242,238,232,0.2)" strokeDasharray="5 5" strokeWidth="1" />

      <g stroke="rgba(242,238,232,0.42)" strokeWidth="0.9" fill="#EDE3D8" fontSize="10" fontFamily="JetBrains Mono, monospace">
        <line x1="0" y1="-18" x2="580" y2="-18" />
        <text x="290" y="-24" textAnchor="middle" stroke="none">80&apos;-0&quot; SITE DEPTH</text>
        <line x1="600" y1="0" x2="600" y2="384" />
        <text x="614" y="192" textAnchor="middle" stroke="none" transform="rotate(-90 614 192)">50&apos;-0&quot; WIDTH</text>
      </g>

      {/* West Entry Plaza */}
      <rect x="18" y="26" width="84" height="332" fill={`url(#${hatchId})`} stroke="#C07A58" strokeWidth="1.2" />
      <text x="60" y="192" fill="#EDE3D8" fontSize="9.5" fontFamily="JetBrains Mono, monospace" textAnchor="middle" transform="rotate(-90 60 192)">
        BASALT FORECOURT PLAZA
      </text>

      {/* Commercial Structural Envelope */}
      <rect x="102" y="26" width="454" height="332" fill="rgba(242,238,232,0.025)" stroke="#F2EEE8" strokeWidth="3.5" />

      {/* Terracotta Brise-Soleil Fins along West Facade */}
      {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((fin) => (
        <line
          key={fin}
          x1="96"
          y1={42 + fin * 27}
          x2="108"
          y2={49 + fin * 27}
          stroke="#C07A58"
          strokeWidth="2.4"
        />
      ))}

      {/* Structural Column Grid */}
      {[188, 306, 424, 520].map((cx) =>
        [108, 276].map((cy) => (
          <rect key={`${cx}-${cy}`} x={cx - 5} y={cy - 5} width="10" height="10" fill="#F2EEE8" />
        ))
      )}

      {/* Partitions: Reception, Boardroom, Open Studio, Service Core */}
      <g stroke="#F2EEE8" strokeWidth="2">
        <line x1="214" y1="26" x2="214" y2="358" />
        <line x1="454" y1="26" x2="454" y2="358" />
        <line x1="214" y1="242" x2="454" y2="242" />
        <line x1="454" y1="190" x2="556" y2="190" />
      </g>

      {/* Workstation desks */}
      {[244, 308, 372].map((dx) => (
        <g key={dx} stroke="rgba(242,238,232,0.35)" fill="none" strokeWidth="1">
          <rect x={dx} y="66" width="42" height="130" rx="2" />
        </g>
      ))}
      <rect x="256" y="274" width="154" height="46" rx="12" fill="none" stroke="rgba(242,238,232,0.4)" strokeWidth="1" />

      {/* Labels */}
      <g fill="#F2EEE8" fontFamily="Inter Tight, sans-serif" textAnchor="middle">
        <text x="158" y="186" fontSize="11" fontWeight="500">RECEPTION</text>
        <text x="158" y="202" fontSize="8.5" fill="rgba(242,238,232,0.55)" fontFamily="JetBrains Mono, monospace">DOUBLE-HT LOBBY</text>

        <text x="334" y="136" fontSize="11.5" fontWeight="500">OPEN DESIGN STUDIO BAY</text>
        <text x="334" y="152" fontSize="8.5" fill="rgba(242,238,232,0.55)" fontFamily="JetBrains Mono, monospace">COLUMN-FREE 32&apos; × 28&apos;</text>

        <text x="334" y="302" fontSize="10.5" fontWeight="500">EXECUTIVE BOARDROOM</text>

        <text x="505" y="108" fontSize="10" fontWeight="500">LIFT &amp; STAIR</text>
        <text x="505" y="122" fontSize="8" fill="rgba(242,238,232,0.55)" fontFamily="JetBrains Mono, monospace">SERVICE CORE</text>

        <text x="505" y="278" fontSize="10" fontWeight="500">CAFÉ &amp; ARCHIVE</text>
      </g>

      {/* West Entry Arrow */}
      <path d="M 68 192 L 104 192" stroke="#C07A58" strokeWidth="2" />
      <polygon points="104,192 96,187 96,197" fill="#C07A58" />
    </g>
  );
}

/* 4. Solstice Garden House (60 x 90 South-Facing) */
function SolsticePlan({ hatchId, waterId }: { hatchId: string; waterId: string }) {
  return (
    <g transform="translate(110, 74)">
      <rect x="0" y="0" width="580" height="404" fill="none" stroke="rgba(242,238,232,0.2)" strokeDasharray="5 5" strokeWidth="1" />

      <g stroke="rgba(242,238,232,0.42)" strokeWidth="0.9" fill="#EDE3D8" fontSize="10" fontFamily="JetBrains Mono, monospace">
        <line x1="0" y1="-16" x2="580" y2="-16" />
        <text x="290" y="-22" textAnchor="middle" stroke="none">90&apos;-0&quot; ESTATE SPAN</text>
        <line x1="-22" y1="0" x2="-22" y2="404" />
        <text x="-30" y="202" textAnchor="middle" stroke="none" transform="rotate(-90 -30 202)">60&apos;-0&quot; WIDTH</text>
      </g>

      {/* Central Reflecting Water Court */}
      <rect x="196" y="114" width="188" height="234" fill={`url(#water-${waterId.replace('water-', '')})`} stroke="#C07A58" strokeWidth="1.4" />
      {/* Floating stepping stones */}
      {[152, 184, 216, 248, 280, 312].map((sy) => (
        <rect key={sy} x="256" y={sy} width="68" height="18" rx="6" fill="rgba(237,227,216,0.22)" stroke="#EDE3D8" strokeWidth="1" />
      ))}
      <text x="290" y="138" fill="#D6E0E5" fontSize="9" fontFamily="JetBrains Mono, monospace" textAnchor="middle">
        BASALT REFLECTING COURT
      </text>

      {/* North Connecting Gallery */}
      <rect x="28" y="28" width="524" height="86" fill="rgba(242,238,232,0.03)" stroke="#F2EEE8" strokeWidth="3.2" />

      {/* West Pavilion (Living & Dining) */}
      <rect x="28" y="114" width="168" height="234" fill="rgba(242,238,232,0.025)" stroke="#F2EEE8" strokeWidth="3.2" />
      <line x1="28" y1="234" x2="196" y2="234" stroke="#F2EEE8" strokeWidth="2" />

      {/* East Pavilion (Private Suites) */}
      <rect x="384" y="114" width="168" height="234" fill="rgba(242,238,232,0.025)" stroke="#F2EEE8" strokeWidth="3.2" />
      <line x1="384" y1="234" x2="552" y2="234" stroke="#F2EEE8" strokeWidth="2" />

      {/* South Garden Strip */}
      <rect x="28" y="348" width="524" height="36" fill={`url(#${hatchId})`} stroke="rgba(242,238,232,0.24)" strokeWidth="1" />

      {/* Labels */}
      <g fill="#F2EEE8" fontFamily="Inter Tight, sans-serif" textAnchor="middle">
        <text x="290" y="74" fontSize="11.5" fontWeight="500">NORTH VERANDAH &amp; FAMILY GALLERY</text>
        <text x="112" y="176" fontSize="11" fontWeight="500">DINING &amp; KITCHEN</text>
        <text x="112" y="294" fontSize="11" fontWeight="500">LIVING PAVILION</text>
        <text x="468" y="176" fontSize="11" fontWeight="500">MASTER PAVILION</text>
        <text x="468" y="294" fontSize="11" fontWeight="500">GARDEN SUITE</text>
      </g>

      {/* South Entry Arrow */}
      <path d="M 290 402 L 290 366" stroke="#C07A58" strokeWidth="2" />
      <polygon points="290,366 285,374 295,374" fill="#C07A58" />
    </g>
  );
}

/* 5. Lavelle Design Atrium (45 x 70 North-Facing Commercial) */
function KoraAtriumPlan({ hatchId }: { hatchId: string }) {
  return (
    <g transform="translate(150, 96)">
      <rect x="0" y="0" width="500" height="392" fill="none" stroke="rgba(242,238,232,0.2)" strokeDasharray="5 5" strokeWidth="1" />
      <rect x="24" y="24" width="452" height="344" fill="rgba(242,238,232,0.025)" stroke="#F2EEE8" strokeWidth="3.5" />

      {/* Central Skylit Tree Atrium */}
      <rect x="176" y="112" width="148" height="168" fill={`url(#${hatchId})`} stroke="#C07A58" strokeWidth="1.5" />
      <circle cx="250" cy="196" r="34" fill="none" stroke="#C07A58" strokeWidth="1.2" />
      <circle cx="250" cy="196" r="10" fill="rgba(192,122,88,0.4)" />
      <text x="250" y="142" fill="#EDE3D8" fontSize="9" fontFamily="JetBrains Mono, monospace" textAnchor="middle">SKYLIT TREE</text>
      <text x="250" y="264" fill="#C07A58" fontSize="9" fontFamily="JetBrains Mono, monospace" textAnchor="middle">ATRIUM COURT</text>

      {/* Partitions */}
      <g stroke="#F2EEE8" strokeWidth="2">
        <line x1="176" y1="24" x2="176" y2="368" />
        <line x1="324" y1="24" x2="324" y2="368" />
        <line x1="24" y1="196" x2="176" y2="196" />
        <line x1="324" y1="196" x2="476" y2="196" />
      </g>

      <g fill="#F2EEE8" fontFamily="Inter Tight, sans-serif" textAnchor="middle">
        <text x="100" y="112" fontSize="11" fontWeight="500">RECEPTION GALLERY</text>
        <text x="100" y="286" fontSize="11" fontWeight="500">MATERIAL LIBRARY</text>
        <text x="400" y="112" fontSize="11" fontWeight="500">STUDIO WORKBAY</text>
        <text x="400" y="286" fontSize="11" fontWeight="500">CLIENT LOUNGE</text>
        <text x="250" y="72" fontSize="10" fontWeight="500">NORTH ENTRY FOYER</text>
        <text x="250" y="330" fontSize="10" fontWeight="500">SERVICE &amp; STAIR CORE</text>
      </g>

      <path d="M 250 4 L 250 38" stroke="#C07A58" strokeWidth="2" />
      <polygon points="250,38 245,30 255,30" fill="#C07A58" />
    </g>
  );
}

/* 6. Longitudinal Architectural Section Study */
function SectionStudy({ hatchId }: { hatchId: string }) {
  return (
    <g transform="translate(80, 92)">
      {/* Ground line */}
      <line x1="0" y1="350" x2="640" y2="350" stroke="#F2EEE8" strokeWidth="2.5" />
      <rect x="0" y="350" width="640" height="34" fill={`url(#${hatchId})`} />

      {/* Three-level cantilevered structural profile */}
      <g fill="rgba(242,238,232,0.035)" stroke="#F2EEE8" strokeWidth="2.5">
        {/* Ground floor slab & walls */}
        <rect x="76" y="230" width="460" height="120" />
        {/* First floor cantilevered slab */}
        <rect x="44" y="120" width="520" height="110" />
        {/* Roof slab & clerestory monitor */}
        <rect x="28" y="106" width="564" height="14" fill="rgba(242,238,232,0.16)" />
        <rect x="234" y="58" width="164" height="48" />
      </g>

      {/* Double-height atrium cutout */}
      <rect x="242" y="120" width="148" height="230" fill="#191613" stroke="rgba(192,122,88,0.55)" strokeDasharray="4 4" strokeWidth="1.2" />

      {/* Passive thermal airflow arrows */}
      <g stroke="#C07A58" strokeWidth="1.8" fill="none">
        <path d="M 38 300 Q 150 296 290 250 T 316 74" />
        <polygon points="316,74 311,83 321,83" fill="#C07A58" />
        <path d="M 596 294 Q 480 288 340 242 T 320 96" strokeDasharray="4 3" />
      </g>

      {/* Solar angle ray */}
      <line x1="590" y1="22" x2="430" y2="122" stroke="#EDE3D8" strokeWidth="1" strokeDasharray="3 4" />
      <text x="546" y="34" fill="#EDE3D8" fontSize="9" fontFamily="JetBrains Mono, monospace">SUMMER SOLSTICE 68°</text>

      {/* Level elevation markers */}
      <g fill="rgba(242,238,232,0.68)" fontSize="9" fontFamily="JetBrains Mono, monospace">
        <text x="604" y="116">+7.40m ROOF</text>
        <text x="604" y="234">+3.80m LVL 01</text>
        <text x="604" y="346">+0.45m PLINTH</text>
      </g>

      <g fill="#F2EEE8" fontFamily="Inter Tight, sans-serif" textAnchor="middle">
        <text x="156" y="294" fontSize="10.5" fontWeight="500">LIVING BAY</text>
        <text x="316" y="206" fontSize="10.5" fill="#C07A58" fontWeight="500">THERMAL STACK</text>
        <text x="316" y="222" fontSize="9" fill="rgba(242,238,232,0.6)" fontFamily="JetBrains Mono, monospace">ATRIUM VOID</text>
        <text x="466" y="294" fontSize="10.5" fontWeight="500">COURTYARD DECK</text>
        <text x="156" y="180" fontSize="10.5" fontWeight="500">MASTER LEVEL</text>
        <text x="466" y="180" fontSize="10.5" fontWeight="500">STUDY LOFT</text>
      </g>
    </g>
  );
}
