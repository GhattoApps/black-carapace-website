export function WorldMapBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden select-none"
      style={{
        maskImage: "radial-gradient(ellipse 85% 75% at 50% 45%, #000 35%, transparent 100%)",
        WebkitMaskImage:
          "radial-gradient(ellipse 85% 75% at 50% 45%, #000 35%, transparent 100%)",
      }}
    >
      <svg
        viewBox="0 0 1200 600"
        preserveAspectRatio="xMidYMid slice"
        className="h-full w-full opacity-90"
      >
        <defs>
          <pattern
            id="bc-world-dots"
            x="0"
            y="0"
            width="14"
            height="14"
            patternUnits="userSpaceOnUse"
          >
            <circle cx="2" cy="2" r="1.25" fill="rgba(245, 245, 239, 0.14)" />
          </pattern>

          <clipPath id="bc-world-continents">
            {/* North America */}
            <path d="M120,120 L270,100 L330,140 L315,210 L265,250 L215,260 L185,220 L130,175 Z" />
            {/* South America */}
            <path d="M275,305 L345,320 L380,385 L345,480 L300,535 L280,455 L255,365 Z" />
            {/* Europe */}
            <path d="M510,115 L635,100 L660,155 L585,195 L515,185 L495,150 Z" />
            {/* Africa */}
            <path d="M510,215 L610,210 L670,275 L655,365 L595,455 L550,445 L535,345 L490,275 Z" />
            {/* Asia */}
            <path d="M675,105 L955,100 L1020,175 L985,255 L890,285 L815,275 L735,245 L675,185 Z" />
            {/* Australia */}
            <path d="M895,375 L995,370 L1025,435 L955,470 L895,435 Z" />
          </clipPath>
        </defs>

        {/* Subtle Longitude & Latitude Coordinate Arcs */}
        <g stroke="rgba(255, 255, 255, 0.045)" strokeWidth="1" fill="none">
          <line x1="0" y1="150" x2="1200" y2="150" />
          <line x1="0" y1="300" x2="1200" y2="300" />
          <line x1="0" y1="450" x2="1200" y2="450" />
          <line x1="300" y1="0" x2="300" y2="600" />
          <line x1="600" y1="0" x2="600" y2="600" />
          <line x1="900" y1="0" x2="900" y2="600" />
          <ellipse cx="600" cy="300" rx="520" ry="255" />
          <ellipse cx="600" cy="300" rx="340" ry="255" />
        </g>

        {/* Dot-Matrix Landmass Silhouettes */}
        <rect
          x="0"
          y="0"
          width="1200"
          height="600"
          fill="url(#bc-world-dots)"
          clipPath="url(#bc-world-continents)"
        />

        {/* Crisp Operational Coordinate Arcs */}
        <g stroke="rgba(181, 207, 132, 0.22)" strokeWidth="1.25" strokeDasharray="4 5" fill="none">
          <path d="M565,285 Q600,220 620,165" />
          <path d="M565,285 Q440,210 275,195" />
          <path d="M565,285 Q720,245 865,235" />
        </g>

        {/* Subtle Coordinate Markers */}
        {[
          { cx: 565, cy: 285 },
          { cx: 620, cy: 165 },
          { cx: 275, cy: 195 },
          { cx: 865, cy: 235 },
        ].map((pt) => (
          <g key={`${pt.cx}-${pt.cy}`}>
            <circle
              cx={pt.cx}
              cy={pt.cy}
              r="11"
              fill="none"
              stroke="rgba(181, 207, 132, 0.28)"
              strokeWidth="1"
            />
            <circle cx={pt.cx} cy={pt.cy} r="3" fill="#B5CF84" />
          </g>
        ))}
      </svg>
    </div>
  );
}
