const barCount = 48;

const bars = Array.from({ length: barCount }, (_, index) => {
  const x = 172 + index * 3.4;
  const fall = 1 - (index / barCount) * 0.45;
  const jitter = 0.82 + 0.18 * Math.abs(Math.sin(index * 1.9));
  const height = Math.round(92 * fall * jitter);
  return {
    x: +x.toFixed(2),
    y: +(116 - height / 2).toFixed(1),
    h: height,
    dOut: `${(index * 0.04).toFixed(3)}s`,
    dIn: `${((barCount - 1 - index) * 0.04).toFixed(3)}s`,
  };
});

const labels = {
  speaking: "The agent is speaking",
  listening: "The agent is listening to the caller",
  paused: "The agent is paused",
};

export default function SpeakingAgent({ mode = "speaking", waveColor = "var(--terracotta)" }) {
  const label = labels[mode] ?? labels.paused;
  const cls = mode === "speaking" ? "sa-speak" : mode === "listening" ? "sa-listen" : "";

  return (
    <svg
      viewBox="0 0 340 260"
      role="img"
      aria-label={label}
      className={cls ? `sa ${cls}` : "sa"}
      style={{ width: "100%", height: "auto", display: "block" }}
    >
      <g className="sa-fig">
        <g fill="none" stroke="#1a1916" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round">
          <path d="M152 172 C160 132 162 92 156 64 C148 38 126 24 102 26 C76 28 60 48 56 76 C52 112 50 152 42 198" />
          <path d="M76 76 C96 66 122 60 148 56 C150 80 150 104 144 118 C138 130 126 136 112 134 C100 132 90 122 83 96" />
          <path d="M82 94 C72 92 68 78 77 76" />
          <path d="M128 94 C125 100 126 104 131 104" />
          <path d="M102 132 L103 148 M125 134 L126 148" />
          <path d="M103 148 C110 152 119 152 126 148" />
          <path d="M103 148 C84 150 66 156 58 172 C50 188 52 212 58 258" />
          <path d="M71 192 C73 212 75 234 77 258" />
          <path d="M150 192 C148 214 147 236 147 258" />
          <path d="M126 148 C140 150 156 158 162 176 C166 196 164 220 160 258" />
          <path className="sa-smile" d="M117 114 C121 119 128 119 132 114" />
        </g>
        <circle cx="111" cy="88" r="2.6" fill="#1a1916" />
        <circle cx="136" cy="86" r="2.6" fill="#1a1916" />
        <ellipse className="sa-mouth" cx="124" cy="116" rx="5" ry="3.8" fill="#fffffc" stroke="#1a1916" strokeWidth="2.3" />
      </g>
      {bars.map((bar) => (
        <g key={bar.x}>
          <rect
            className="sa-bar sa-out"
            x={bar.x}
            y={bar.y}
            width="1.7"
            height={bar.h}
            rx="0.85"
            fill={waveColor}
            style={{ animationDelay: bar.dOut }}
          />
          <rect
            className="sa-bar sa-in"
            x={bar.x}
            y={bar.y}
            width="1.7"
            height={bar.h}
            rx="0.85"
            fill="#1a1916"
            fillOpacity="0.35"
            style={{ animationDelay: bar.dIn }}
          />
        </g>
      ))}
    </svg>
  );
}
