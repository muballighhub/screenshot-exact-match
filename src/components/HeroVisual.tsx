/**
 * Abstract hero illustration: everyday business work on the left and the
 * people and tools it serves on the right, joined through one intelligent core.
 * Pure SVG and CSS, so it stays sharp and weighs almost nothing.
 */

const CORE = { x: 300, y: 280 };

const inputs = [
  { x: 78, y: 112, mx: 186, my: 178, label: "Enquiries" },
  { x: 52, y: 282, mx: 170, my: 282, label: "Documents" },
  { x: 84, y: 448, mx: 192, my: 388, label: "Follow-ups" },
];

const outputs = [
  { x: 522, y: 112, mx: 414, my: 178, label: "Your tools" },
  { x: 548, y: 282, mx: 430, my: 282, label: "Your team" },
  { x: 516, y: 448, mx: 408, my: 388, label: "Customers" },
];

const ambient = [
  [140, 52],
  [300, 44],
  [462, 58],
  [24, 190],
  [578, 196],
  [30, 380],
  [574, 372],
  [150, 516],
  [300, 528],
  [452, 512],
] as const;

export function HeroVisual() {
  const paths = [
    ...inputs.map((n) => `M${n.x} ${n.y}L${n.mx} ${n.my}L${CORE.x} ${CORE.y}`),
    ...outputs.map((n) => `M${CORE.x} ${CORE.y}L${n.mx} ${n.my}L${n.x} ${n.y}`),
  ];
  const nodes = [...inputs, ...outputs];

  return (
    <svg
      viewBox="0 0 600 560"
      role="img"
      aria-label="Abstract diagram of everyday business work, such as enquiries, documents and follow-ups, connected through one intelligent system to your tools, your team and your customers."
      className="h-auto w-full"
    >
      <defs>
        <radialGradient id="hero-core-glow">
          <stop offset="0" style={{ stopColor: "var(--primary)", stopOpacity: 0.55 }} />
          <stop offset="0.55" style={{ stopColor: "var(--primary)", stopOpacity: 0.12 }} />
          <stop offset="1" style={{ stopColor: "var(--primary)", stopOpacity: 0 }} />
        </radialGradient>
        <linearGradient id="hero-core-fill" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" style={{ stopColor: "var(--primary-glow)" }} />
          <stop offset="1" style={{ stopColor: "var(--primary)" }} />
        </linearGradient>
        <linearGradient id="hero-flow" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" style={{ stopColor: "var(--primary-glow)" }} />
          <stop offset="1" style={{ stopColor: "var(--cyan)" }} />
        </linearGradient>
      </defs>

      <g aria-hidden="true">
        <circle cx={CORE.x} cy={CORE.y} r="210" fill="url(#hero-core-glow)" />

        {/* Orbit rings */}
        <circle cx={CORE.x} cy={CORE.y} r="168" fill="none" className="stroke-border/50" />
        <circle
          cx={CORE.x}
          cy={CORE.y}
          r="118"
          fill="none"
          strokeDasharray="2 10"
          strokeLinecap="round"
          className="ring-spin stroke-primary-glow/60"
          strokeWidth="1.5"
        />
        <circle cx={CORE.x} cy={CORE.y} r="74" fill="none" className="stroke-border" />

        {/* Ambient points */}
        {ambient.map(([x, y], i) => (
          <circle
            key={`${x}-${y}`}
            cx={x}
            cy={y}
            r="2"
            className="node-pulse fill-muted-foreground/60"
            style={{ animationDelay: `${i * 0.4}s` }}
          />
        ))}

        {/* Structure linking the inner nodes */}
        <path
          d="M186 178L170 282L192 388M414 178L430 282L408 388M186 178L414 178M192 388L408 388"
          fill="none"
          className="stroke-border/70"
        />

        {/* Connections, with a signal travelling along each one */}
        {paths.map((d, i) => (
          <g key={d} fill="none" strokeLinejoin="round">
            <path d={d} className="stroke-border" strokeWidth="1.25" />
            <path
              d={d}
              pathLength={100}
              stroke="url(#hero-flow)"
              strokeWidth="2.25"
              strokeLinecap="round"
              className="flow-line"
              style={{ animationDelay: `${-i * 0.75}s` }}
            />
          </g>
        ))}

        {/* Inner nodes */}
        {nodes.map((n) => (
          <circle
            key={`m-${n.label}`}
            cx={n.mx}
            cy={n.my}
            r="5"
            className="fill-background stroke-primary-glow"
            strokeWidth="1.5"
          />
        ))}

        {/* Outer nodes */}
        {nodes.map((n, i) => (
          <g key={n.label}>
            <circle cx={n.x} cy={n.y} r="19" className="fill-card stroke-border" />
            <circle
              cx={n.x}
              cy={n.y}
              r="5"
              className={i < 3 ? "node-pulse fill-primary-glow" : "node-pulse fill-cyan"}
              style={{ animationDelay: `${i * 0.5}s` }}
            />
            <text
              x={n.x}
              y={n.y + 42}
              textAnchor="middle"
              className="hidden fill-muted-foreground font-sans text-[13px] tracking-wide sm:block"
            >
              {n.label}
            </text>
          </g>
        ))}

        {/* Core */}
        <rect
          x={CORE.x - 40}
          y={CORE.y - 40}
          width="80"
          height="80"
          rx="18"
          fill="url(#hero-core-fill)"
          transform={`rotate(45 ${CORE.x} ${CORE.y})`}
        />
        <rect
          x={CORE.x - 40}
          y={CORE.y - 40}
          width="80"
          height="80"
          rx="18"
          fill="none"
          className="stroke-cyan/50"
          transform={`rotate(45 ${CORE.x} ${CORE.y})`}
        />
        <path
          d={`M${CORE.x - 12} ${CORE.y + 14}V${CORE.y - 14}L${CORE.x + 12} ${CORE.y + 14}V${CORE.y - 14}`}
          fill="none"
          className="stroke-primary-foreground"
          strokeWidth="4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
    </svg>
  );
}
