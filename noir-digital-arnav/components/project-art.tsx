import type { ArtKind } from "@/lib/site-data";

const mono = "IBM Plex Mono, ui-monospace, monospace";
const disp = "Space Grotesk, system-ui, sans-serif";

/** Illustrated covers for projects that don't have a photo yet. 4:3 unless noted. */
export default function ProjectArt({ kind }: { kind: ArtKind }) {
  const common = { className: "w-full h-full block", preserveAspectRatio: "xMidYMid slice", "aria-hidden": true } as const;

  if (kind === "emergency")
    return (
      <svg viewBox="0 0 400 300" {...common}>
        <rect width="400" height="300" fill="#170909" />
        {Array.from({ length: 11 }).map((_, i) => <line key={i} x1={i * 40} y1="0" x2={i * 40} y2="300" stroke="#2a1212" />)}
        {Array.from({ length: 8 }).map((_, i) => <line key={i} x1="0" y1={i * 40} x2="400" y2={i * 40} stroke="#2a1212" />)}
        <circle cx="318" cy="92" r="70" fill="#ff3b30" opacity=".12" />
        <circle cx="318" cy="92" r="42" fill="#ff3b30" opacity=".22" />
        <path d="M296 118 v-26 a22 22 0 0 1 44 0 v26 z" fill="#ff4b3e" />
        <rect x="288" y="118" width="60" height="9" rx="2" fill="#fff" opacity=".9" />
        {[[318, 44, 318, 32], [276, 62, 267, 54], [360, 62, 369, 54]].map(([a, b, c, d], i) => <line key={i} x1={a} y1={b} x2={c} y2={d} stroke="#ff4b3e" strokeWidth="3" strokeLinecap="round" />)}
        <rect x="26" y="52" width="236" height="196" fill="#0b0b0b" stroke="#4a2020" />
        <rect x="26" y="52" width="236" height="22" fill="#241010" />
        {[0, 1, 2].map((i) => <circle key={i} cx={42 + i * 14} cy="63" r="3.5" fill={["#ff5f57", "#febc2e", "#28c840"][i]} />)}
        <g fontFamily={mono} fontSize="12.5">
          <text x="40" y="98" fill="#C6FF3D">$ python</text>
          <text x="40" y="122" fill="#ddd">&gt; connecting to emergency_db</text>
          <text x="40" y="146" fill="#ddd">&gt; table: emergency_reports</text>
          <text x="40" y="170" fill="#ff7a6e">&gt; new report logged</text>
          <text x="40" y="194" fill="#777">&gt; status: awaiting response</text>
          <text x="40" y="224" fill="#C6FF3D">_</text>
        </g>
        <text x="26" y="278" fontFamily={disp} fontWeight="700" fontSize="15" fill="#ff7a6e" letterSpacing="2">EMERGENCY RESPONSE</text>
      </svg>
    );

  if (kind === "cad")
    return (
      <svg viewBox="0 0 400 300" {...common}>
        <rect width="400" height="300" fill="#f3eee2" />
        {Array.from({ length: 21 }).map((_, i) => <line key={`v${i}`} x1={i * 20} y1="0" x2={i * 20} y2="300" stroke="#101010" strokeOpacity={i % 5 === 0 ? 0.14 : 0.06} />)}
        {Array.from({ length: 16 }).map((_, i) => <line key={`h${i}`} x1="0" y1={i * 20} x2="400" y2={i * 20} stroke="#101010" strokeOpacity={i % 5 === 0 ? 0.14 : 0.06} />)}
        <g transform="translate(0,-8)">
          <path d="M140 105 Q200 135 260 105 A55 55 0 1 1 260 195 Q200 165 140 195 A55 55 0 1 1 140 105 Z" fill="#e0457b" fillOpacity=".14" stroke="#d12f68" strokeWidth="3" strokeLinejoin="round" />
          <g stroke="#101010" strokeOpacity=".55" strokeDasharray="10 4 2 4" fill="none">
            <line x1="30" y1="150" x2="370" y2="150" /><line x1="110" y1="70" x2="110" y2="230" /><line x1="290" y1="70" x2="290" y2="230" />
          </g>
          <g stroke="#101010" strokeOpacity=".75" fill="none" strokeWidth="1">
            <line x1="110" y1="150" x2="64" y2="118" /><line x1="290" y1="150" x2="338" y2="118" />
            <line x1="200" y1="138" x2="200" y2="62" /><line x1="200" y1="62" x2="226" y2="62" />
          </g>
          <g fontFamily={mono} fontSize="12" fontWeight="500" fill="#101010">
            <text x="42" y="112">R22</text><text x="339" y="112">R22</text><text x="230" y="66">R40</text>
            <text x="94" y="256" fill="#d12f68">R30</text><text x="270" y="256" fill="#d12f68">R32</text>
          </g>
        </g>
        <rect x="262" y="250" width="124" height="38" fill="#f3eee2" stroke="#101010" />
        <line x1="262" y1="269" x2="386" y2="269" stroke="#101010" />
        <text x="270" y="264" fontFamily={mono} fontSize="10" fill="#101010">DRAWING 08</text>
        <text x="270" y="282" fontFamily={mono} fontSize="10" fill="#555">AUTOCAD · 2D</text>
      </svg>
    );

  if (kind === "checkmate")
    return (
      <svg viewBox="0 0 400 300" {...common} preserveAspectRatio="xMidYMin slice">
        <rect width="400" height="300" fill="#101010" />
        {Array.from({ length: 8 }).map((_, r) => Array.from({ length: 5 }).map((__, c) => (
          <rect key={`${r}-${c}`} x={c * 38} y={r * 37.5} width="38" height="37.5" fill={(r + c) % 2 ? "#242424" : "#e9e4d4"} />
        )))}
        <g transform="translate(95,150) scale(1.7)" fill="#101010" stroke="#C6FF3D" strokeWidth="2.2" strokeLinejoin="round">
          <circle cx="0" cy="-32" r="13" />
          <rect x="-12" y="-19" width="24" height="6" rx="2" />
          <path d="M-9 -13 h18 l-3 12 q9 14 11 34 h-34 q2 -20 11 -34 z" />
          <rect x="-22" y="21" width="44" height="9" rx="2" />
        </g>
        <g fill="#C6FF3D">
          {[24, 52, 36, 84, 60, 98, 70, 46, 88, 30, 62, 40].map((h, i) => <rect key={i} x={212 + i * 15} y={128 - h / 2} width="8" height={h} rx="2" opacity={i % 3 === 0 ? 1 : 0.7} />)}
        </g>
        <text x="206" y="62" fontFamily={disp} fontWeight="700" fontSize="30" fill="#fff" letterSpacing="-1">CHECKMATE</text>
        <text x="206" y="94" fontFamily={disp} fontWeight="700" fontSize="30" fill="none" stroke="#fff" strokeWidth="1" letterSpacing="-1">BEATS</text>
        <text x="206" y="204" fontFamily={mono} fontSize="10.5" fill="#bbb" letterSpacing="1.2">WHERE EVERY MOVE</text>
        <text x="206" y="220" fontFamily={mono} fontSize="10.5" fill="#bbb" letterSpacing="1.2">HAS A RHYTHM</text>
      </svg>
    );

  return null;
}
