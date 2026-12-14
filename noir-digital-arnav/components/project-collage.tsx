"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, ArrowUpRight, X } from "lucide-react";
import { projects, type Project } from "@/lib/site-data";
import ProjectArt from "@/components/project-art";
import ProjectMap from "@/components/project-map";

const pad = (n: number) => String(n + 1).padStart(2, "0");
const mono = "font-mono text-xs tracking-[.14em] uppercase";
/** Desktop placement of each card on a 12-column grid. Every cell is filled, no overlaps. */
const PLACE: Record<string, string> = {
  autosentry: "col-span-2 md:col-span-7 md:row-span-2",
  "arduino-labs": "md:col-span-5",
  "emergency-response": "md:col-span-5",
  "checkmate-beats": "md:col-span-6",
  "cad-lab-record": "md:col-span-6"
};

function Cover({ p }: { p: Project }) {
  if (p.cover) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={p.cover.src} alt={p.cover.alt} loading="lazy" decoding="async" className="w-full h-full object-cover" />;
  }
  return p.art ? <ProjectArt kind={p.art} /> : <div className="w-full h-full bg-char" />;
}

export default function ProjectCollage() {
  const [open, setOpen] = useState<number | null>(null);
  const opener = useRef<HTMLElement | SVGElement | null>(null);
  const closeBtn = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDivElement>(null);

  const close = useCallback(() => {
    setOpen(null);
    opener.current?.focus?.();
  }, []);
  const go = useCallback((d: number) => {
    setOpen((i) => (i === null ? i : (i + d + projects.length) % projects.length));
    panel.current?.parentElement?.scrollTo({ top: 0 });
  }, []);

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      else if (e.key === "ArrowRight") go(1);
      else if (e.key === "ArrowLeft") go(-1);
    };
    addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    closeBtn.current?.focus();
    return () => { removeEventListener("keydown", onKey); document.body.style.overflow = ""; };
  }, [open, close, go]);

  const p = open === null ? null : projects[open];

  return (
    <>
      <figure className="sheet mt-14 md:mt-20">
        <figcaption className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 px-5 md:px-8 py-3 border-b border-ink font-mono text-[11px] tracking-[.14em] uppercase">
          <span><span className="text-ember">Sheet 03</span> · Project map</span>
          <span className="text-grey">{projects.length} projects · select any node or card to open it</span>
        </figcaption>

        <div className="pm-wrap px-0 md:px-6 pt-0 md:pt-6"><ProjectMap onPick={(i, el) => { opener.current = el; setOpen(i); }} /></div>

        <div className="flex items-center gap-4 px-5 md:px-8 pt-6 md:pt-8 pb-4 font-mono text-[11px] tracking-[.14em] uppercase">
          <span className="text-ember">Gallery</span><span className="h-px flex-1 bg-[#cfcfcf]" /><span className="text-grey">What each one looked like</span>
        </div>

        <div className="px-5 md:px-8 pb-6 md:pb-8 grid grid-cols-2 gap-3 md:gap-4 md:grid-cols-12 md:auto-rows-[clamp(170px,17.5vw,250px)]" role="list" aria-label="Projects. Select a card to open it.">
          {projects.map((pr, i) => (
            <div key={pr.id} role="listitem" className={`fd ${PLACE[pr.id] ?? "md:col-span-4"} aspect-[4/3] md:aspect-auto`}>
              <button
                type="button"
                className="tile group relative block w-full h-full overflow-hidden bg-ink text-left border border-[#d4d4d4]"
                aria-haspopup="dialog"
                aria-label={`Open project ${pad(i)}: ${pr.name}`}
                onClick={(e) => { opener.current = e.currentTarget; setOpen(i); }}
              >
                <span className="absolute inset-0 transition-transform duration-[900ms] ease-out group-hover:scale-[1.035]"><Cover p={pr} /></span>
                <span className="absolute inset-x-0 bottom-0 pt-14 pb-3 px-3.5 md:px-4 bg-gradient-to-t from-ink/90 via-ink/55 to-transparent text-white flex items-end justify-between gap-3">
                  <span className="min-w-0">
                    <span className="hidden sm:block font-mono text-[10px] tracking-[.14em] uppercase text-white/70">{pad(i)} · {pr.type}</span>
                    <span className="block font-display font-bold leading-[1.1] text-[14px] md:text-[clamp(14px,1.4vw,19px)] mt-1">{pr.name}</span>
                  </span>
                  <ArrowUpRight className="w-4 h-4 shrink-0 text-white/80 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                </span>
              </button>
            </div>
          ))}
        </div>

        <div className="px-5 md:px-8 py-3 border-t border-ink font-mono text-[11px] tracking-[.14em] uppercase text-grey flex flex-wrap justify-between gap-2">
          <span>More coming as I learn</span>
          <span className="hidden md:inline">Arrow keys move between projects once one is open</span>
        </div>
      </figure>

      <AnimatePresence>
        {p && open !== null && (
          <motion.div
            key="overlay"
            className="fixed inset-0 z-[115] overflow-y-auto overscroll-contain bg-black/80 backdrop-blur-sm"
            data-lenis-prevent
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }}
            onMouseDown={(e) => { if (e.target === e.currentTarget) close(); }}
          >
            <motion.div
              ref={panel}
              role="dialog" aria-modal="true" aria-labelledby="pm-title"
              className="relative mx-auto my-0 md:my-10 max-w-[1240px] bg-ink text-white border border-char"
              initial={{ y: 40, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 24, opacity: 0 }} transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="sticky top-0 z-10 flex items-center justify-between gap-4 px-5 md:px-10 py-4 bg-ink/95 backdrop-blur border-b border-char">
                <span className={`${mono} text-grey`}><span className="text-ember">{pad(open)}</span> / {pad(projects.length - 1)} · {p.type}</span>
                <button ref={closeBtn} type="button" onClick={close} className="inline-flex items-center gap-2 font-mono text-xs tracking-widest uppercase border border-current px-3 py-2 hover:bg-lime hover:text-ink hover:border-lime transition-colors" aria-label="Close project">
                  Close <X className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>

              <div className="px-5 md:px-10 pt-8 md:pt-12 pb-10 md:pb-14">
                <h3 id="pm-title" className="font-display font-bold uppercase tracking-[-.04em] leading-[.92] text-[clamp(36px,6.4vw,92px)] break-words">{p.name}<span className="text-lime">.</span></h3>
                <p className={`${mono} text-ember mt-5`}>{p.kicker}</p>
                {p.event && <p className="font-mono text-[11px] tracking-[.12em] uppercase text-grey mt-2">{p.event}</p>}

                <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 mt-10 md:mt-14">
                  <div className="lg:col-span-5">
                    <p className="text-[#d6d6d6] leading-relaxed">{p.description}</p>
                    <p className={`${mono} text-lime mt-10`}>What I built</p>
                    <ul className="mt-4 space-y-3 text-[#cfcfcf]">
                      {p.highlights.map((h) => <li key={h} className="flex gap-3"><span className="text-ember font-mono text-xs mt-1.5">—</span><span>{h}</span></li>)}
                    </ul>
                    <p className={`${mono} text-lime mt-10`}>Made with</p>
                    <div className="flex flex-wrap gap-2 mt-4">{p.stack.map((t) => <span key={t} className="font-mono text-xs border border-[#555] px-2.5 py-1">{t}</span>)}</div>
                    {(p.repository || p.preview) && (
                      <div className="flex gap-8 mt-10 font-mono text-xs uppercase tracking-widest">
                        {p.repository && <a className="ul text-lime" href={p.repository} target="_blank" rel="noopener noreferrer">GitHub ↗</a>}
                        {p.preview && <a className="ul text-lime" href={p.preview} target="_blank" rel="noopener noreferrer">Live ↗</a>}
                      </div>
                    )}
                  </div>

                  <div className="lg:col-span-7 space-y-6">
                    {p.videos[0] && (
                      <figure>
                        <video key={p.videos[0].src} className="w-full bg-black border border-char" controls playsInline preload="metadata" poster={p.videos[0].poster} aria-label={p.videos[0].caption}>
                          <source src={p.videos[0].src} type="video/mp4" />
                        </video>
                        <figcaption className="font-mono text-[11px] uppercase tracking-widest text-grey mt-2">{p.videos[0].caption}</figcaption>
                      </figure>
                    )}
                    {p.images.length > 0 ? (
                      <div className="grid grid-cols-2 gap-4 md:gap-6">
                        {p.images.map((im, k) => (
                          <figure key={im.src} className={k === 0 && p.images.length % 2 === 1 ? "col-span-2" : ""}>
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img src={im.src} alt={im.alt} loading="lazy" decoding="async" className="w-full h-full object-cover border border-char" />
                            <figcaption className="font-mono text-[11px] uppercase tracking-widest text-grey mt-2">{im.caption}</figcaption>
                          </figure>
                        ))}
                      </div>
                    ) : (
                      <div className={`relative overflow-hidden border border-char mx-auto ${p.tile.ratio === "tall" ? "aspect-[3/4] max-w-[420px]" : "aspect-[4/3]"}`}>
                        <Cover p={p} />
                      </div>
                    )}
                    {p.videos.length > 1 && (
                      <div className="grid sm:grid-cols-2 gap-4 md:gap-6">
                        {p.videos.slice(1).map((v) => (
                          <figure key={v.src}>
                            <video key={v.src} className="w-full bg-black border border-char" controls playsInline preload="none" aria-label={v.caption}><source src={v.src} type="video/mp4" /></video>
                            <figcaption className="font-mono text-[11px] uppercase tracking-widest text-grey mt-2">{v.caption}</figcaption>
                          </figure>
                        ))}
                      </div>
                    )}
                  </div>
                </div>

                <div className="flex items-center justify-between gap-4 mt-14 pt-6 border-t border-char font-mono text-xs uppercase tracking-widest">
                  <button type="button" onClick={() => go(-1)} className="ul inline-flex items-center gap-2"><ArrowLeft className="w-4 h-4" aria-hidden="true" /> {projects[(open - 1 + projects.length) % projects.length].name}</button>
                  <button type="button" onClick={() => go(1)} className="ul inline-flex items-center gap-2 text-right">{projects[(open + 1) % projects.length].name} <ArrowRight className="w-4 h-4" aria-hidden="true" /></button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
