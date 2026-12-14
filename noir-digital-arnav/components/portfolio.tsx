"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { ArrowDown, ArrowUpRight, Github, Linkedin, Send } from "lucide-react";
import { certificates, exploring, profile, skillGroups } from "@/lib/site-data";
import ProjectCollage from "@/components/project-collage";

type Repo = { name: string; description: string | null; url: string; homepage: string | null; language: string | null; stars: number; fork?: boolean };
type FormState = { kind: "idle" | "sending" | "sent" | "fallback" | "error"; message: string };
const pad = (n: number) => String(n + 1).padStart(2, "0");
const NAV = ["Home", "About", "Skills", "Projects", "Education", "Contact"];
const mono = "font-mono text-xs tracking-[.14em] uppercase";
const H2 = "rh font-display font-bold uppercase tracking-[-.04em] leading-[.9]";
const Ln = ({ children }: { children: React.ReactNode }) => <span className="ln"><span>{children}</span></span>;
/** Outlined letters that fill orange one after another once scrolled into view (see .lfill in globals.css). */
const Letters = ({ text, step = 38, start }: { text: string; step?: number; start?: string }) => {
  let n = 0; // running letter index, so the fill keeps going across words
  return (
    <span className="lfill" aria-label={text} data-start={start}>
      {text.split(" ").map((word, wi) => (
        <span key={wi}>
          {wi > 0 && " "}
          <span className="wd" aria-hidden="true">
            {Array.from(word).map((c, ci) => <span key={ci} className="ch" style={{ transitionDelay: `${n++ * step}ms` }}>{c}</span>)}
          </span>
        </span>
      ))}
    </span>
  );
};
const Scrub = ({ text }: { text: string }) => <p className="scrub">{text.split(" ").map((w, i) => <span className="w" key={i}>{w} </span>)}</p>;

export default function Portfolio() {
  const root = useRef<HTMLDivElement>(null);
  const [menu, setMenu] = useState(false);
  const [repos, setRepos] = useState<Repo[]>([]);
  const [repoUnavailable, setRepoUnavailable] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "", website: "" });
  const [state, setState] = useState<FormState>({ kind: "idle", message: "" });
  const year = new Date().getFullYear();

  useEffect(() => {
    // Always ask the server for the current list, and again whenever the tab is opened or revisited, so new repos appear without a redeploy.
    const load = () => fetch("/api/github", { cache: "no-store" }).then((r) => r.json()).then((d) => {
      setRepos(d.repositories ?? []); setRepoUnavailable(Boolean(d.unavailable));
    }).catch(() => setRepoUnavailable(true));
    load();
    const onVis = () => { if (document.visibilityState === "visible") load(); };
    document.addEventListener("visibilitychange", onVis);
    return () => document.removeEventListener("visibilitychange", onVis);
  }, []);
  useEffect(() => { ScrollTrigger.refresh(); }, [repos]);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenu(false);
    addEventListener("keydown", onKey); return () => removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const reduce = matchMedia("(prefers-reduced-motion:reduce)").matches;
    const q = gsap.utils.selector(root);
    let lenis: Lenis | undefined;
    const tick = (t: number) => lenis?.raf(t * 1000);
    const curEl = root.current?.querySelector<HTMLElement>("#cur");
    const nav = root.current?.querySelector<HTMLElement>("nav.site");
    const links = q(".nl");

    if (!reduce) {
      lenis = new Lenis({ lerp: 0.09 });
      lenis.on("scroll", ScrollTrigger.update);
      gsap.ticker.add(tick); gsap.ticker.lagSmoothing(0);
    }
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest<HTMLAnchorElement>('a[href^="#"]');
      if (!a) return;
      setMenu(false);
      const t = document.querySelector(a.getAttribute("href") || "");
      if (t && lenis) { e.preventDefault(); lenis.scrollTo(t as HTMLElement, { duration: 1.4 }); }
    };
    document.addEventListener("click", onClick);

    const ctx = gsap.context(() => {
      q("section[data-t]").forEach((s) => ScrollTrigger.create({
        trigger: s, start: "top 40px", end: "bottom 40px",
        onToggle: (self) => { if (self.isActive && nav) {
          nav.dataset.t = (s as HTMLElement).dataset.t;
          links.forEach((l) => l.classList.toggle("on", l.getAttribute("href") === "#" + s.id));
        } }
      }));
      q(".lfill").forEach((el) => el.classList.remove("on"));
      if (reduce) { q(".lfill").forEach((el) => el.classList.add("on")); q("#curtain").forEach((c) => c.remove()); gsap.set("#tll", { scaleY: 1 }); return; }

      gsap.set(q("#home .ln>span"), { yPercent: 115 }); gsap.set(q(".fade"), { opacity: 0, y: 24 });
      gsap.timeline()
        .from(q("#cw"), { yPercent: 110, duration: 0.8, ease: "expo.out" })
        .to(q("#curtain"), { yPercent: -100, duration: 1, ease: "expo.inOut" }, "+=.35").set(q("#curtain"), { display: "none" })
        .to(q("#home .ln>span"), { yPercent: 0, duration: 1.2, ease: "expo.out", stagger: 0.09 }, "-=.5")
        .to(q(".fade"), { opacity: 1, y: 0, duration: 0.9, stagger: 0.1, ease: "power3.out" }, "-=.7");
      q(".rh").forEach((h) => gsap.from(h.querySelectorAll(".ln>span"), { yPercent: 115, duration: 1.1, ease: "expo.out", stagger: 0.08, scrollTrigger: { trigger: h, start: "top 88%" } }));
      q(".fd").forEach((el) => gsap.from(el, { opacity: 0, y: 36, duration: 1, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 90%" } }));
      q(".lfill").forEach((el) => ScrollTrigger.create({ trigger: el, start: (el as HTMLElement).dataset.start || "top 90%", onEnter: () => el.classList.add("on"), onLeaveBack: () => el.classList.remove("on") }));
      q(".scrub").forEach((p) => gsap.fromTo(p.querySelectorAll(".w"), { opacity: 0.15 }, { opacity: 1, stagger: 0.12, ease: "none", scrollTrigger: { trigger: p, start: "top 82%", end: "bottom 58%", scrub: true } }));
      gsap.fromTo(q("#tll"), { scaleY: 0 }, { scaleY: 1, ease: "none", scrollTrigger: { trigger: q("#tl")[0], start: "top 65%", end: "bottom 70%", scrub: true } });
      gsap.to(q(".big-r"), { yPercent: -35, ease: "none", scrollTrigger: { trigger: q("#home")[0], start: "top top", end: "bottom top", scrub: true } });
      gsap.to(q("#bar"), { scaleX: 1, ease: "none", scrollTrigger: { start: 0, end: "max", scrub: 0.2 } });
    }, root);

    let onMove: ((e: MouseEvent) => void) | undefined;
    const hoverEls: [Element, () => void, () => void][] = [];
    if (!reduce && curEl && matchMedia("(hover:hover) and (pointer:fine)").matches) {
      const x = gsap.quickTo(curEl, "x", { duration: 0.35, ease: "power3" }), y = gsap.quickTo(curEl, "y", { duration: 0.35, ease: "power3" });
      onMove = (e) => { curEl.style.opacity = "1"; x(e.clientX - 13); y(e.clientY - 13); };
      addEventListener("mousemove", onMove);
      document.querySelectorAll("a,button").forEach((el) => {
        const on = () => curEl.classList.add("b"), off = () => curEl.classList.remove("b");
        el.addEventListener("mouseenter", on); el.addEventListener("mouseleave", off); hoverEls.push([el, on, off]);
      });
    }
    return () => {
      ctx.revert(); document.removeEventListener("click", onClick);
      if (onMove) removeEventListener("mousemove", onMove);
      hoverEls.forEach(([el, on, off]) => { el.removeEventListener("mouseenter", on); el.removeEventListener("mouseleave", off); });
      gsap.ticker.remove(tick); lenis?.destroy(); ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, []);

  const set = (k: keyof typeof form, v: string) => setForm((f) => ({ ...f, [k]: v }));

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setState({ kind: "sending", message: "Sending your message…" });
    try {
      const res = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(form) });
      const data = await res.json();
      if (res.ok && data.sent) { setState({ kind: "sent", message: "Your message has been sent." }); setForm({ name: "", email: "", subject: "", message: "", website: "" }); }
      else if (res.status === 503 && data.configured === false) setState({ kind: "fallback", message: "Messages can’t be delivered from this site yet. Please reach out on LinkedIn or GitHub for now." });
      else setState({ kind: "error", message: data.error || "Something went wrong. Please try again." });
    } catch { setState({ kind: "error", message: "Could not reach the contact service. Please try again." }); }
  }

  const rowLink = "row flex justify-between items-center gap-4 py-6 border-b border-char font-display font-medium text-lg md:text-xl";
  const fields: { k: keyof typeof form; label: string; type?: string; ac: string }[] = [
    { k: "name", label: "Name", ac: "name" }, { k: "email", label: "Email", type: "email", ac: "email" }, { k: "subject", label: "Subject", ac: "off" }
  ];

  return (
    <div ref={root}>
      <div id="cur" aria-hidden="true" />
      <div id="bar" className="fixed top-0 left-0 right-0 h-[2px] bg-ember origin-left scale-x-0 z-[100]" />
      <div id="curtain" className="fixed inset-0 z-[110] bg-ink grid place-items-center" aria-hidden="true">
        <div className="font-display font-bold text-4xl tracking-tight overflow-hidden"><span id="cw" className="block">ARNAV BAIRAGI<span className="text-lime">®</span></span></div>
      </div>

      <nav data-t="dark" className="site fixed top-0 inset-x-0 z-50 border-b" style={{ paddingTop: "env(safe-area-inset-top,0px)" }} aria-label="Primary">
        <div className="mx-auto max-w-[1360px] px-5 md:px-12 h-[64px] flex items-center justify-between">
          <a href="#home" className="font-display font-bold text-[15px] flex items-center gap-3" aria-label="Arnav Bairagi, home"><span className="dot w-2 h-2 rounded-full" title="Open to connections" />{profile.brand}</a>
          <div className="hidden md:flex gap-8">{NAV.map((n) => <a key={n} className="nl" href={`#${n.toLowerCase()}`}>{n}</a>)}</div>
          <button className="md:hidden font-mono text-xs tracking-widest border border-current px-3 py-2" aria-expanded={menu} aria-controls="mm" onClick={() => setMenu(!menu)}>{menu ? "CLOSE" : "MENU"}</button>
        </div>
      </nav>
      <AnimatePresence>
        {menu && (
          <motion.div id="mm" key="mm" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.4 }}
            className="fixed inset-0 z-40 bg-ink text-white flex flex-col justify-end px-5 pt-24" style={{ paddingBottom: "calc(40px + env(safe-area-inset-bottom,0px))" }}>
            <div className="font-display font-bold text-[13vw] leading-[1.02] uppercase tracking-tighter">
              {NAV.map((n, i) => (
                <motion.a key={n} href={`#${n.toLowerCase()}`} className="block border-t border-char py-2" initial={{ y: 30, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.05 * i, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}>
                  <span className="text-ember text-xs font-mono align-top mr-3">0{i}</span>{n}
                </motion.a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <main>
        <section id="home" data-t="dark" className="relative bg-ink min-h-[100svh] w-full flex items-center justify-center overflow-hidden grain pt-[76px] pb-16 md:pb-20">
          <div className="cols absolute inset-0 pointer-events-none" />
          <div className="absolute inset-0 pointer-events-none" style={{ background: "radial-gradient(ellipse 60% 55% at 50% 52%, rgba(231,111,50,.10), transparent 70%), radial-gradient(ellipse 45% 40% at 50% 40%, rgba(198,255,61,.05), transparent 70%)" }} />
          <div className="absolute inset-0 grid place-items-center pointer-events-none overflow-hidden" aria-hidden="true">
            <div className="big-r font-display font-bold text-[78vw] md:text-[42vw] leading-none ol text-char select-none opacity-70">®</div>
          </div>
          <div className="relative w-full max-w-[1360px] mx-auto px-5 md:px-12 flex flex-col items-center text-center">
            <p className={`fade ${mono} text-[11px] md:text-xs text-lime flex items-center gap-4`}><span className="w-8 md:w-12 h-px bg-lime" />CSE × AI &amp; ML / Software + Embedded<span className="w-8 md:w-12 h-px bg-lime" /></p>
            <h1 className="hero-h font-display font-bold uppercase tracking-[-.045em] leading-[.94] mt-6 md:mt-8">
              <Ln>Thinking in code<span className="text-lime">.</span></Ln><Ln><span className="ol">Building</span></Ln><Ln>what’s next<span className="text-ember">.</span></Ln>
            </h1>
            <p className="fade mt-8 md:mt-10 text-[#cfcfcf] max-w-[56ch] text-[15px] md:text-[17px] leading-relaxed">I’m {profile.name}, a Computer Science student specializing in AI &amp; Machine Learning. I build software and hardware — from Arduino circuits to an RFID smart-parking prototype.</p>
            <div className="fade mt-8 flex flex-wrap justify-center gap-3"><a className="btn f" href="#projects">View my work <ArrowDown className="w-4 h-4" /></a><a className="btn" href="#contact">Let’s connect</a></div>
            <div className="fade mt-8 flex justify-center gap-8 font-mono text-xs tracking-widest uppercase text-[#bdbdbd]">
              <a className="ul !inline-flex items-center gap-2" href={profile.github} target="_blank" rel="noopener noreferrer"><Github className="w-4 h-4" />GitHub</a>
              <a className="ul !inline-flex items-center gap-2" href={profile.linkedin} target="_blank" rel="noopener noreferrer"><Linkedin className="w-4 h-4" />LinkedIn</a>
            </div>
            <p className={`fade mt-7 ${mono} text-[11px] text-[#bdbdbd] flex items-center gap-2.5`}><span className="relative flex w-2 h-2"><span className="absolute inset-0 rounded-full bg-lime opacity-60 animate-ping" /><span className="relative w-2 h-2 rounded-full bg-lime" /></span>Open to internships</p>
          </div>
          <a href="#about" className="fade [@media(max-height:760px)]:hidden absolute bottom-5 md:bottom-7 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 font-mono text-[10px] tracking-[.2em] uppercase text-grey" aria-label="Scroll to About">
            Scroll<span className="block w-px h-8 bg-gradient-to-b from-grey to-transparent" />
          </a>
        </section>

        <div className="bg-lime text-ink overflow-hidden border-y border-ink py-3" aria-hidden="true">
          <div className="mq font-display font-bold uppercase text-lg md:text-2xl tracking-tight whitespace-nowrap">
            {[0, 1].map((k) => <span key={k} className="pr-6">Thinking in code ✦ Artificial Intelligence ✦ Machine Learning ✦ Embedded Systems ✦ Computer Science ✦ Building what’s next ✦ </span>)}
          </div>
        </div>

        <section id="about" data-t="light" className="lt relative bg-white text-ink py-28 md:py-44 overflow-hidden">
          <div className="cols l absolute inset-0 pointer-events-none" />
          <div className="relative mx-auto max-w-[1360px] px-5 md:px-12 grid md:grid-cols-12 gap-10">
            <div className="md:col-span-4"><div className="md:sticky md:top-28">
              <div className="font-display font-bold text-[34vw] md:text-[14vw] leading-[.8] ol text-ember">01</div>
              <p className={`${mono} mt-6`}>The person behind the code</p>
            </div></div>
            <div className="md:col-span-8">
              <h2 className={`${H2} text-[clamp(38px,7.2vw,112px)]`}><Ln>Curious by nature.</Ln><Ln>Driven by <span className="text-ember">technology.</span></Ln></h2>
              <div className="grid md:grid-cols-5 gap-10 mt-14 md:mt-20">
                <div className="md:col-span-3 space-y-6 text-lg md:text-xl leading-relaxed">
                  <Scrub text="My educational journey began at Andhra Education Society, where I first became curious about how technology works. That curiosity is what pushed me toward computer science." />
                  <Scrub text="Today I’m a first-year B.Tech student in Computer Science and Engineering at Manav Rachna University, specializing in Artificial Intelligence and Machine Learning." />
                  <Scrub text="I’m interested in software development, emerging technology and, above all, learning with intention. Alongside code, I enjoy building with hardware: from Arduino lab circuits to AutoSentry, an RFID-based smart parking prototype my team presented at Engineering Exploration." />
                </div>
                <dl className="md:col-span-2 border-t-2 border-ink self-start font-mono text-[12px] uppercase tracking-wider">
                  {[["Degree", "B.Tech CSE"], ["Focus", "AI & ML"], ["Year", "First"], ["University", "Manav Rachna"], ["Status", "Learning"]].map(([a, b]) => (
                    <div key={a} className="flex justify-between gap-4 py-4 border-b border-[#ddd]"><dt className="text-grey">{a}</dt><dd className={`text-right ${a === "Status" ? "text-ember" : ""}`}>{b}</dd></div>
                  ))}
                </dl>
              </div>
            </div>
          </div>
        </section>

        <section id="skills" data-t="dark" className="relative bg-ink py-28 md:py-44 grain overflow-hidden">
          <div className="relative mx-auto max-w-[1360px] px-5 md:px-12">
            <div className="flex items-end justify-between gap-6 flex-wrap">
              <h2 className={`${H2} text-[clamp(44px,10vw,160px)]`}><Ln>My</Ln><Ln><span className="ol">toolkit</span></Ln></h2>
              <p className={mono}><span className="text-ember">02</span> / Tools I’m working with</p>
            </div>
            <div className="mt-16 md:mt-24 border-t border-char">
              {skillGroups.filter((g) => g.items.length > 0).map((g, i) => (
                <div key={g.title} className="row grid md:grid-cols-12 gap-4 items-center py-7 md:py-9 px-1 md:px-4 border-b border-char">
                  <span className="font-mono text-xs text-ember md:col-span-1">{pad(i)}</span>
                  <h3 className="font-display font-bold uppercase tracking-tight text-2xl md:text-4xl md:col-span-5 leading-none">{g.title}</h3>
                  <ul className="md:col-span-6 flex flex-wrap gap-2">
                    {g.items.map((s) => <li key={s} className="font-mono text-[13px] border border-current px-3 py-1.5">{s}</li>)}
                  </ul>
                </div>
              ))}
            </div>
            <p className="font-mono text-xs text-grey mt-8">// Tools I have actually used in labs and projects.</p>
          </div>
        </section>

        <section id="projects" data-t="light" className="lt relative bg-soft text-ink py-28 md:py-44 overflow-hidden">
          <div className="mx-auto max-w-[1360px] px-5 md:px-12">
            <p className={mono}><span className="text-ember">03</span> / Selected work</p>
            <h2 className={`${H2} text-[clamp(44px,10vw,160px)] mt-6`}><Ln>Things I’ve</Ln><Ln>built<span className="text-ember">.</span></Ln></h2>
            <p className="mt-8 text-[#444] max-w-[56ch]">Five things I’ve made so far — circuits, a bit of code, a website and some drawings. The map shows how they group together; open any node or card to see what I actually did.</p>
            <ProjectCollage />
            {repos.length > 0 && (
              <div className="mt-28 md:mt-40">
                <p className={mono}>More on GitHub · {repos.length} public {repos.length === 1 ? "repository" : "repositories"}, updated live</p>
                <div className="mt-6 border-t-2 border-ink">
                  {repos.map((r, i) => (
                    <div key={r.url} className="fd row grid md:grid-cols-12 gap-4 items-start py-8 md:py-10 px-1 md:px-4 border-b border-[#ccc]">
                      <span className="font-mono text-xs text-ember md:col-span-1">{pad(i)}</span>
                      <div className="md:col-span-8"><p className={`${mono} text-grey`}>{r.fork ? "Forked repository" : "GitHub repository"}{r.language ? ` / ${r.language}` : ""}</p>
                        <h3 className="font-display font-bold uppercase tracking-[-.03em] leading-none text-3xl md:text-5xl mt-3 break-words">{r.name}</h3>
                        <p className="mt-4 text-[#444] max-w-[56ch]">{r.description || "No description provided yet."}</p></div>
                      <div className="md:col-span-3 flex md:justify-end items-center gap-5 font-mono text-xs uppercase tracking-widest">
                        {r.stars > 0 && <span>{r.stars} ★</span>}
                        <a className="ul inline-flex items-center gap-1 font-medium" href={r.url} target="_blank" rel="noopener noreferrer" aria-label={`Open ${r.name} repository`}>Repo <ArrowUpRight className="w-4 h-4" /></a>
                        {r.homepage && <a className="ul font-medium" href={r.homepage} target="_blank" rel="noopener noreferrer">Live ↗</a>}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
            <div className="mt-16 flex flex-wrap justify-between items-center gap-4 border-t border-ink pt-6">
              <span className="font-mono text-xs uppercase tracking-widest inline-flex items-center gap-2"><Github className="w-4 h-4" />More code, less talk.</span>
              <a className="ul font-mono text-xs uppercase tracking-widest font-medium text-ember" href={profile.github} target="_blank" rel="noopener noreferrer">Explore GitHub ↗</a>
            </div>
            {repoUnavailable && <p className="font-mono text-xs text-grey mt-6">Live repository data is temporarily unavailable. Visit GitHub directly to see the public profile.</p>}
          </div>
        </section>

        <section id="education" data-t="dark" className="relative bg-ink py-28 md:py-44 overflow-hidden">
          <div className="cols absolute inset-0 pointer-events-none" />
          <div className="relative mx-auto max-w-[1360px] px-5 md:px-12 grid md:grid-cols-12 gap-12">
            <div className="md:col-span-5"><div className="md:sticky md:top-28">
              <p className={mono}><span className="text-ember">04</span> / The journey</p>
              <h2 className={`${H2} text-[clamp(44px,7vw,104px)] mt-6`}><Ln>Where</Ln><Ln>I’ve</Ln><Ln><span className="text-lime">learned.</span></Ln></h2>
            </div></div>
            <div id="tl" className="md:col-span-7 relative pl-10 md:pl-16">
              <div className="absolute left-0 top-0 bottom-0 w-px bg-char" /><div id="tll" className="absolute left-0 top-0 bottom-0 w-px bg-ember origin-top" />
              <div className="fd relative pb-24"><span className="absolute -left-[46px] md:-left-[70px] top-3 w-[11px] h-[11px] bg-ember" />
                <p className={`${mono} text-grey`}>School</p><h3 className="font-display font-bold uppercase tracking-tight text-3xl md:text-6xl mt-3 leading-none">{profile.school}</h3><p className="text-[#bbb] mt-4">School education</p></div>
              <div className="fd relative"><span className="absolute -left-[46px] md:-left-[70px] top-3 w-[11px] h-[11px] bg-lime" />
                <p className={`${mono} text-lime`}>Present · {profile.year}</p><h3 className="font-display font-bold uppercase tracking-tight text-3xl md:text-6xl mt-3 leading-none">{profile.university}</h3>
                <p className="text-[#bbb] mt-4">{profile.degree}<br />Specialization: {profile.specialization}</p></div>
              <div className="fd relative pt-24"><span className="absolute -left-[46px] md:-left-[70px] top-[108px] w-[11px] h-[11px] bg-white" />
                <p className={`${mono} text-grey`}>Certificates</p>
                <h3 className="font-display font-bold uppercase tracking-tight text-3xl md:text-6xl mt-3 leading-none">Learning on the side.</h3>
                <p className="text-[#bbb] mt-4 max-w-[52ch]">Two short Power BI courses I finished online. Select a certificate to see it in full.</p>
                <ul className="mt-8 grid sm:grid-cols-2 gap-5">
                  {certificates.map((c) => (
                    <li key={c.title}>
                      <a href={c.image} target="_blank" rel="noopener noreferrer" className="group flex flex-col h-full border border-char hover:border-ember transition-colors" aria-label={`${c.title}, ${c.date}. Opens the certificate in a new tab.`}>
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={c.image} alt={`Certificate of completion: ${c.title}`} loading="lazy" className="w-full h-auto block bg-white" />
                        <span className="flex items-start justify-between gap-3 p-4">
                          <span><span className="block font-display font-bold text-lg leading-tight">{c.title}</span><span className={`block ${mono} text-[10.5px] text-grey mt-2`}>{c.issuer}</span><span className={`block ${mono} text-[10.5px] text-ember mt-1`}>{c.date}</span></span>
                          <ArrowUpRight className="w-4 h-4 shrink-0 mt-1 text-grey transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                        </span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section id="exploring" data-t="light" className="lt bg-white text-ink py-24 md:py-36">
          <div className="mx-auto max-w-[1360px] px-5 md:px-12">
            <p className={`${mono} flex items-center gap-3`}><span className="w-8 h-px bg-ember" />Currently exploring</p>
            <ul className="mt-10 border-t-2 border-ink">
              {exploring.map((x, i) => (
                <li key={x} className="ex flex items-baseline gap-5 md:gap-10 border-b border-[#ddd] py-4 md:py-6">
                  <span className="font-mono text-xs text-ember">{pad(i)}</span>
                  <span className="block min-w-0 font-display font-bold uppercase tracking-[-.035em] leading-[.98] text-[clamp(28px,6vw,88px)] [text-wrap:balance]"><Letters text={x} /></span>
                </li>
              ))}
            </ul>
            <p className="font-mono text-xs text-grey mt-6">// Interests I’m learning about, not claims of expertise.</p>
          </div>
        </section>

        <section id="contact" data-t="dark" className="relative bg-ink pt-28 md:pt-44 overflow-hidden grain">
          <div className="relative mx-auto max-w-[1360px] px-5 md:px-12">
            <p className={mono}><span className="text-ember">05</span> / Let’s connect</p>
            <h2 className={`${H2} text-[clamp(44px,10.5vw,170px)] mt-6 tracking-[-.045em]`}><Ln>Have an idea?</Ln><Ln><span className="text-lime">Let’s build</span></Ln><Ln>something.</Ln></h2>
            <div className="grid md:grid-cols-12 gap-14 mt-20 md:mt-28">
              <div className="md:col-span-5 fd">
                <a className={`${rowLink} border-y`} href="#name"><span>Email</span><ArrowUpRight className="w-5 h-5 shrink-0" /></a>
                <a className={rowLink} href={profile.linkedin} target="_blank" rel="noopener noreferrer"><span>LinkedIn</span><ArrowUpRight className="w-5 h-5" /></a>
                <a className={rowLink} href={profile.github} target="_blank" rel="noopener noreferrer"><span>GitHub</span><ArrowUpRight className="w-5 h-5" /></a>
              </div>
              <form className="md:col-span-7 fd grid gap-7" onSubmit={submit}>
                <div className="grid md:grid-cols-2 gap-7">
                  {fields.slice(0, 2).map((f) => <div key={f.k}><label htmlFor={f.k}>{f.label}</label><input id={f.k} name={f.k} type={f.type || "text"} autoComplete={f.ac} required value={form[f.k]} onChange={(e) => set(f.k, e.target.value)} /></div>)}
                </div>
                <div><label htmlFor="subject">Subject</label><input id="subject" name="subject" required value={form.subject} onChange={(e) => set("subject", e.target.value)} /></div>
                <div><label htmlFor="message">Message</label><textarea id="message" name="message" rows={4} required maxLength={5000} value={form.message} onChange={(e) => set("message", e.target.value)} /></div>
                <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden"><label htmlFor="website">Website</label><input id="website" name="website" tabIndex={-1} autoComplete="off" value={form.website} onChange={(e) => set("website", e.target.value)} /></div>
                <div><button className="btn f" type="submit" disabled={state.kind === "sending"}>{state.kind === "sending" ? "Sending…" : "Send message"} <Send className="w-4 h-4" /></button></div>
                <AnimatePresence>
                  {state.message && (
                    <motion.p key={state.kind} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} role="status" aria-live="polite"
                      className={`font-mono text-xs ${state.kind === "sent" ? "text-lime" : state.kind === "sending" ? "text-[#ccc]" : "text-ember"}`}>
                      {state.message}
                    </motion.p>
                  )}
                </AnimatePresence>
              </form>
            </div>
          </div>
          <footer className="relative mt-24 md:mt-36 border-t border-char">
            <div className="mx-auto max-w-[1360px] px-5 md:px-12 py-6 flex flex-wrap gap-x-8 gap-y-3 justify-between items-center font-mono text-xs uppercase tracking-wider text-[#aaa]">
              <span>© {year} {profile.brand}</span>
              <div className="flex flex-wrap gap-6">
                <a className="ul" href={profile.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
                <a className="ul" href={profile.github} target="_blank" rel="noopener noreferrer">GitHub</a>
                <a className="ul" href="#name">Email</a>
                <a className="ul text-lime" href="#home">Back to top ↑</a>
              </div>
            </div>
            <div className="font-display font-bold uppercase whitespace-nowrap leading-[.78] tracking-[-.05em] text-[12.2vw] text-center select-none text-char overflow-hidden pt-4" aria-hidden="true"><Letters text="Arnav Bairagi®" step={55} start="top 99%" /></div>
          </footer>
        </section>
      </main>
    </div>
  );
}
