"use client";

import { projects } from "@/lib/site-data";

type Pick = (index: number, el: HTMLElement | SVGElement) => void;

const pad = (n: number) => String(n + 1).padStart(2, "0");

/** Where each project sits on the map: column x, width, and lane row. */
const POS: Record<string, { x: number; w: number; row: number }> = {
  "arduino-labs": { x: 470, w: 220, row: 0 },
  autosentry: { x: 760, w: 216, row: 0 },
  "emergency-response": { x: 470, w: 220, row: 1 },
  "checkmate-beats": { x: 470, w: 220, row: 2 },
  "cad-lab-record": { x: 470, w: 220, row: 3 }
};
const rowY = (r: number) => 84 + r * 66;

const GROUPS = [
  { key: "embedded", label: "Embedded & IoT", rows: [0] },
  { key: "software", label: "Software", rows: [1] },
  { key: "web", label: "Web", rows: [2] },
  { key: "media", label: "Media & design", rows: [3] }
] as const;

const INK = "#101010";
const EMBER = "#E76F32";
const LINE = "#8c8c8c";

/**
 * A quiet, drawing-sheet style overview of everything I've made, grouped by what kind of work it was.
 * Desktop: an SVG diagram. Mobile: the same grouping as a short tree.
 */
export default function ProjectMap({ onPick }: { onPick: Pick }) {
  const catY = (rows: readonly number[]) => (rowY(rows[0]) + rowY(rows[rows.length - 1])) / 2;
  const rootY = (rowY(0) + rowY(3)) / 2;

  return (
    <>
      {/* desktop / tablet */}
      <svg viewBox="0 0 1000 330" className="hidden md:block w-full h-auto" role="group" aria-label="Project map. Four areas of work lead to five projects. Select a project to open it.">
        <defs>
          <pattern id="pm-dots" width="20" height="20" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r=".9" fill="#d6d6d6" /></pattern>
          <marker id="pm-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1 L10 5 L0 9 z" fill={LINE} /></marker>
          <marker id="pm-arrow-o" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1 L10 5 L0 9 z" fill={EMBER} /></marker>
        </defs>
        <rect width="1000" height="330" fill="url(#pm-dots)" />

        <text x="24" y="30" className="font-mono" fontSize="10.5" fill="#777" letterSpacing="2">AREAS</text>
        <text x="252" y="30" className="font-mono" fontSize="10.5" fill="#777" letterSpacing="2">KIND OF WORK</text>
        <text x="470" y="30" className="font-mono" fontSize="10.5" fill="#777" letterSpacing="2">PROJECTS</text>

        {/* connectors */}
        <g fill="none" stroke={LINE} strokeWidth="1.2">
          {GROUPS.map((g) => <path key={g.key} d={`M200 ${rootY} H226 V${catY(g.rows)} H252`} />)}
          {GROUPS.map((g) =>
            g.rows.map((r) => (
              <path key={g.key + r} d={g.rows.length === 1 ? `M402 ${rowY(r)} H468` : `M402 ${catY(g.rows)} H436 V${rowY(r)} H468`} markerEnd="url(#pm-arrow)" />
            ))
          )}
        </g>
        <path d={`M690 ${rowY(0)} H758`} fill="none" stroke={EMBER} strokeWidth="1.4" markerEnd="url(#pm-arrow-o)" />
        <text x="724" y={rowY(0) - 9} textAnchor="middle" className="font-mono" fontSize="9.5" fill={EMBER} letterSpacing="1.4">LED TO</text>

        {/* root */}
        <g>
          <rect x="24" y={rootY - 44} width="176" height="88" fill={INK} />
          <rect x="24" y={rootY - 44} width="8" height="8" fill={EMBER} />
          <text x="112" y={rootY - 6} textAnchor="middle" className="font-display" fontWeight="700" fontSize="17" fill="#fff" letterSpacing=".4">ARNAV</text>
          <text x="112" y={rootY + 14} textAnchor="middle" className="font-display" fontWeight="700" fontSize="17" fill="#fff" letterSpacing=".4">BAIRAGI</text>
          <text x="112" y={rootY + 33} textAnchor="middle" className="font-mono" fontSize="9" fill="#9a9a9a" letterSpacing="1.2">CSE · AI &amp; ML</text>
        </g>

        {/* categories */}
        {GROUPS.map((g, gi) => (
          <g key={g.key}>
            <rect x="252" y={catY(g.rows) - 21} width="150" height="42" fill="#fff" stroke={INK} />
            <text x="266" y={catY(g.rows) - 4} className="font-mono" fontSize="9.5" fill={EMBER} letterSpacing="1.2">{String(gi + 1).padStart(2, "0")}</text>
            <text x="266" y={catY(g.rows) + 12} className="font-display" fontWeight="700" fontSize="13" fill={INK} letterSpacing=".2">{g.label}</text>
          </g>
        ))}

        {/* projects */}
        {projects.map((p, i) => {
          const pos = POS[p.id];
          if (!pos) return null;
          const cy = rowY(pos.row);
          const wip = p.type === "In progress";
          return (
            <g
              key={p.id}
              className="pm-node"
              role="button"
              tabIndex={0}
              aria-label={`Open project ${pad(i)}: ${p.name}`}
              aria-haspopup="dialog"
              onClick={(e) => onPick(i, e.currentTarget)}
              onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); onPick(i, e.currentTarget); } }}
            >
              <rect className="bg" x={pos.x} y={cy - 25} width={pos.w} height="50" fill="#fff" stroke={INK} strokeDasharray={wip ? "4 3" : undefined} />
              <rect x={pos.x} y={cy - 25} width="6" height="6" fill={EMBER} />
              <text x={pos.x + 14} y={cy - 1} className="font-display" fontWeight="700" fontSize="13.5" fill={INK}>{p.name}</text>
              <text x={pos.x + 14} y={cy + 15} className="font-mono" fontSize="9.5" fill="#777" letterSpacing="1.2">{p.type.toUpperCase()}</text>
              <text x={pos.x + pos.w - 12} y={cy + 15} textAnchor="end" className="font-mono" fontSize="10" fill={EMBER}>{pad(i)}</text>
            </g>
          );
        })}
      </svg>

      {/* mobile */}
      <ol className="md:hidden space-y-7 p-5">
        <li className="font-mono text-[11px] tracking-[.14em] uppercase text-grey">Arnav Bairagi · CSE · AI &amp; ML</li>
        {GROUPS.map((g, gi) => {
          const items = projects.map((p, i) => ({ p, i })).filter(({ p }) => p.group === g.key);
          return (
            <li key={g.key}>
              <p className="font-display font-bold text-lg leading-none"><span className="font-mono text-xs text-ember mr-3">{String(gi + 1).padStart(2, "0")}</span>{g.label}</p>
              <ul className="mt-3 ml-1 border-l border-[#bbb] pl-4 space-y-2">
                {items.map(({ p, i }) => (
                  <li key={p.id}>
                    <button
                      type="button"
                      aria-haspopup="dialog"
                      onClick={(e) => onPick(i, e.currentTarget)}
                      className="w-full text-left border border-ink bg-white px-3 py-2.5 flex items-baseline justify-between gap-3 active:bg-soft"
                    >
                      <span className="min-w-0"><span className="block font-display font-bold text-[15px] leading-tight">{p.name}</span><span className="block font-mono text-[10px] tracking-[.12em] uppercase text-grey mt-1">{p.type}</span></span>
                      <span className="font-mono text-[11px] text-ember shrink-0">{pad(i)}</span>
                    </button>
                  </li>
                ))}
              </ul>
            </li>
          );
        })}
      </ol>
    </>
  );
}
