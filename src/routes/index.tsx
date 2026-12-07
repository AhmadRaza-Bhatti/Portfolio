import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform, useSpring, useMotionValue, useReducedMotion } from "motion/react";
import { ArrowUpRight, Braces, Code2, Copy, FileCode2, GitBranch, Github, Layers, Mail, Palette, Sparkles, Wind } from "lucide-react";
import { HoverSurface, MagneticLink } from "@/components/portfolio-hover";
import { PixelPortrait } from "@/components/pixel-portrait";
import { Toaster, toast } from "sonner";
import Lenis from "lenis";

const photo = { url: "/ahmad.png" };
const weblearnImg = { url: "/weblearn.png" };
const trelloImg = { url: "/trello.png" };
const groceryImg = { url: "/grocery.png" };

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Ahmad Raza Bhatti — Frontend Developer" },
      { name: "description", content: "Portfolio of Ahmad Raza Bhatti, a frontend developer and BS Software Engineering student at COMSATS University Islamabad, Vehari Campus." },
      { property: "og:title", content: "Ahmad Raza Bhatti — Frontend Developer" },
      { property: "og:description", content: "Clean, responsive and user-friendly web interfaces. See my projects and get in touch." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Portfolio,
});

const GITHUB = "https://github.com/ahmadraza-bhatti";
const EMAIL = "contactahmadraza01@gmail.com";
const skills = ["HTML5", "CSS3", "JavaScript", "React", "Tailwind CSS", "Bootstrap", "Git", "GitHub"];
const skillIcons = [FileCode2, Palette, Braces, Code2, Wind, Layers, GitBranch, Github];
const projects = [
  {
    n: "01",
    title: "WebLearn",
    tag: "University project · Main work",
    desc: "An educational website about one subject: Web Development. It has a home page, a lecture listing page, an About page and eight individual lecture pages, built with reusable CSS styling and responsive layouts. No JavaScript.",
    stack: ["HTML", "CSS", "Bootstrap"],
    link: "https://ahmadraza-bhatti.github.io/WebLearn/",
    code: "https://github.com/ahmadraza-bhatti/WebLearn",
    img: weblearnImg.url,
  },
  {
    n: "02",
    title: "Task Board",
    tag: "Trello-style task manager",
    desc: "A frontend task board inspired by Kanban tools. Tasks are organized into To Do, Pending and Completed columns, and some data is kept in browser storage so it stays after a refresh. Not an official Trello product.",
    stack: ["HTML", "CSS", "JavaScript", "localStorage"],
    link: "https://ahmadraza-bhatti.github.io/Trello-App/",
    code: "https://github.com/ahmadraza-bhatti/Trello-App",
    img: trelloImg.url,
  },
  {
    n: "03",
    title: "Grocery Store",
    tag: "E-commerce frontend",
    desc: "A frontend grocery shopping site that presents grocery products and an ordering experience in a clean, browsable layout. Frontend only.",
    stack: ["HTML", "CSS", "JavaScript"],
    link: "https://ahmadraza-bhatti.github.io/Grocery-Store/",
    code: "https://github.com/ahmadraza-bhatti/Grocery-Store",
    img: groceryImg.url,
  },
];

function Portfolio() {
  useEffect(() => {
    const lenis = new Lenis({ lerp: 0.09 });
    let id = 0;
    const raf = (t: number) => { lenis.raf(t); id = requestAnimationFrame(raf); };
    id = requestAnimationFrame(raf);
    return () => { cancelAnimationFrame(id); lenis.destroy(); };
  }, []);

  const { scrollYProgress } = useScroll();
  const bar = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  return (
    <div className="grain relative overflow-x-clip bg-background text-foreground selection:bg-primary selection:text-primary-foreground">
      <Toaster position="bottom-right" richColors />
      <motion.div style={{ scaleX: bar }} className="fixed left-0 right-0 top-0 z-50 h-1 origin-left bg-gradient-to-r from-primary/55 via-primary to-primary/80 shadow-[0_0_12px_var(--primary)]" />
      <Cursor />
      <Nav />
      <Hero />
      <Marquee />
      <About />
      <Projects />
      <Skills />
      <Contact />
    </div>
  );
}

function Cursor() {
  const x = useMotionValue(-100), y = useMotionValue(-100);
  const sx = useSpring(x, { stiffness: 350, damping: 28 }), sy = useSpring(y, { stiffness: 350, damping: 28 });
  useEffect(() => {
    const m = (e: MouseEvent) => { x.set(e.clientX - 12); y.set(e.clientY - 12); };
    window.addEventListener("mousemove", m);
    return () => window.removeEventListener("mousemove", m);
  }, [x, y]);
  return (
    <>
      <motion.div style={{ x: sx, y: sy }} className="pointer-events-none fixed left-0 top-0 z-[70] hidden h-6 w-6 rounded-full border border-primary/80 bg-primary/10 backdrop-blur-[2px] transition-transform duration-100 md:block" />
      <motion.div style={{ x, y }} className="pointer-events-none fixed left-0 top-0 z-[71] hidden h-1.5 w-1.5 rounded-full bg-primary md:block" />
    </>
  );
}

function Nav() {
  const links = [["About", "#about"], ["Work", "#work"], ["Skills", "#skills"], ["Contact", "#contact"]];
  return (
    <motion.header initial={{ y: -40, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.5, duration: 0.8 }}
      className="fixed inset-x-0 top-0 z-40 flex items-center justify-between px-6 py-5 md:px-12">
      <a href="#top" className="group flex items-center gap-2 rounded-full border border-border/80 bg-background/80 px-4 py-1.5 font-display text-lg font-bold tracking-tight backdrop-blur-md transition-colors hover:border-primary">
        <span>ARB</span><span className="text-primary transition-transform duration-300 group-hover:rotate-45">✦</span>
      </a>
      <nav className="hidden gap-8 rounded-full border border-border/80 bg-background/80 px-8 py-2.5 font-mono text-xs uppercase tracking-widest backdrop-blur-md shadow-lg shadow-black/5 md:flex">
        {links.map(([l, h]) => (
          <a key={l} href={h} className="nav-hover text-foreground/80 transition-colors hover:text-primary">{l}</a>
        ))}
      </nav>
      <MagneticLink href="#contact" outline className="border-primary/60 bg-background/80 px-5 py-2.5 text-primary backdrop-blur-md hover:bg-primary hover:text-primary-foreground shadow-sm">
        <span>Hire me</span> <ArrowUpRight className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      </MagneticLink>
    </motion.header>
  );
}

function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const imgY = useTransform(scrollYProgress, [0, 1], ["0%", "35%"]);
  const imgScale = useTransform(scrollYProgress, [0, 1], [1, 1.15]);
  const nameX1 = useTransform(scrollYProgress, [0, 1], ["0%", "-20%"]);
  const nameX2 = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  return (
    <section id="top" ref={ref} className="relative flex h-[115vh] min-h-[680px] items-end justify-center overflow-hidden">
      <div className="absolute left-1/2 top-1/4 h-[70vmin] w-[70vmin] -translate-x-1/2 rounded-full bg-primary/15 blur-[140px] pointer-events-none animate-pulse" />
      <motion.div style={{ opacity: fade }} className="pointer-events-none absolute inset-x-0 top-[20%] z-0 select-none font-display font-bold uppercase leading-[0.82]">
        <motion.div style={{ x: nameX1 }} className="whitespace-nowrap text-center text-[16vw] text-outline opacity-90"><WaveName text="Ahmad Raza" outline /></motion.div>
        <motion.div style={{ x: nameX2 }} className="whitespace-nowrap text-center text-[16vw] text-foreground/95"><WaveName text="Bhatti" /></motion.div>
      </motion.div>
      <motion.div
        initial={{ opacity: 0, y: 80 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
        style={{ y: imgY, scale: imgScale, maskImage: "linear-gradient(to bottom, black 75%, transparent)" }}
        className="relative z-10 h-[80vh] grayscale-[20%] transition-all duration-700 hover:grayscale-0"
      >
        <PixelPortrait src={photo.url} alt="Portrait of Ahmad Raza Bhatti" className="h-full portrait-hover" />
      </motion.div>
      <div className="absolute inset-x-0 bottom-0 z-20 h-56 bg-gradient-to-t from-background via-background/80 to-transparent" />

      <motion.div style={{ opacity: fade }} className="absolute bottom-16 left-6 z-30 max-w-sm md:left-12">
        <div className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-primary backdrop-blur-md mb-3">
          <span className="h-2 w-2 rounded-full bg-primary animate-ping" />
          <span>Available for roles & freelance</span>
        </div>
        <p className="font-mono text-xs uppercase tracking-[0.3em] text-primary">Frontend Developer</p>
        <p className="mt-2 text-sm text-muted-foreground leading-relaxed">Crafting clean, responsive, and immersive digital web interfaces with modern tools.</p>
      </motion.div>

      <motion.div style={{ opacity: fade }} className="absolute bottom-16 right-6 z-30 hidden text-right font-mono text-xs uppercase tracking-widest text-muted-foreground md:right-12 md:block">
        <p className="text-foreground font-medium">BS Software Engineering</p>
        <p className="text-muted-foreground/80">COMSATS · Vehari Campus</p>
        <div className="mt-4 flex items-center justify-end gap-2 text-primary">
          <Sparkles className="h-3.5 w-3.5 animate-spin" style={{ animationDuration: "4s" }} />
          <span>Scroll to explore</span>
        </div>
      </motion.div>
    </section>
  );
}

function WaveName({ text, outline = false }: { text: string; outline?: boolean }) {
  const reduced = useReducedMotion();
  return (
    <span aria-label={text} className="inline-flex">
      {text.split("").map((c, i) => (
        <motion.span key={i} aria-hidden="true"
          className={`name-letter pointer-events-auto inline-block ${outline ? "is-outline" : ""}`}
          whileHover={reduced ? {} : { y: "-0.15em", rotate: i % 2 ? 6 : -6, scale: 1.1 }}
          transition={{ type: "spring", stiffness: 450, damping: 10 }}
        >{c === " " ? " " : c}</motion.span>
      ))}
    </span>
  );
}

function Marquee() {
  const items = [...skills, ...skills];
  return (
    <div className="relative z-30 -rotate-1 border-y border-border/80 bg-primary py-5 text-primary-foreground shadow-lg">
      <motion.div animate={{ x: ["0%", "-50%"] }} transition={{ duration: 28, repeat: Infinity, ease: "linear" }} className="flex w-max gap-12 font-display text-2xl font-bold uppercase tracking-wider">
        {[...items, ...items].map((s, i) => <span key={i} className="flex items-center gap-12">{s}<span className="text-primary-foreground/70">✦</span></span>)}
      </motion.div>
    </div>
  );
}

function Reveal({ children, delay = 0, className = "" }: { children: React.ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }} className={className}>{children}</motion.div>
  );
}

function Label({ n, t }: { n: string; t: string }) {
  return (
    <div className="flex items-center gap-3 mb-6">
      <span className="font-mono text-xs font-semibold text-primary">({n})</span>
      <span className="font-mono text-xs uppercase tracking-[0.3em] text-primary">{t}</span>
      <div className="h-[1px] w-12 bg-primary/30" />
    </div>
  );
}

function About() {
  const text = "I'm a frontend developer who enjoys turning ideas into clean, responsive and visually appealing interfaces. I'm sharpening my skills through university coursework and hands-on projects, and I'm open to frontend roles and freelance work.";
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 85%", "end 45%"] });
  const words = text.split(" ");
  return (
    <section id="about" className="mx-auto max-w-6xl px-6 py-32 md:px-12 md:py-44">
      <Label n="01" t="About Me" />
      <p ref={ref} className="flex flex-wrap font-display text-3xl font-medium leading-[1.3] md:text-5xl">
        {words.map((w, i) => <Word key={i} p={scrollYProgress} r={[i / words.length, (i + 1) / words.length]}>{w}</Word>)}
      </p>
      <div className="mt-16 grid gap-6 font-mono text-sm md:grid-cols-3">
        {[
          ["Studying", "BS Software Engineering"],
          ["University", "COMSATS Islamabad, Vehari Campus"],
          ["Focus & Goal", "Modern Frontend UI & Responsive Web Apps"]
        ].map(([k, v], i) => (
          <Reveal key={k} delay={i * 0.1}>
            <div className="group rounded-2xl border border-border bg-card/50 p-6 transition-all duration-300 hover:border-primary/50 hover:bg-card hover:shadow-lg">
              <p className="text-xs uppercase tracking-widest text-muted-foreground">{k}</p>
              <p className="mt-2 text-base font-semibold text-foreground group-hover:text-primary transition-colors">{v}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function Word({ children, p, r }: { children: string; p: ReturnType<typeof useScroll>["scrollYProgress"]; r: [number, number] }) {
  const o = useTransform(p, r, [0.15, 1]);
  const y = useTransform(p, r, [10, 0]);
  return <motion.span style={{ opacity: o, y }} className="mr-[0.25em] inline-block">{children}</motion.span>;
}

function Projects() {
  return (
    <section id="work" className="mx-auto max-w-6xl px-6 py-28 md:px-12">
      <Label n="02" t="Selected work" />
      <h2 className="mb-16 font-display text-5xl font-bold md:text-7xl">Things I've <span className="text-primary">built</span></h2>
      <div className="space-y-12">
        {projects.map((p, i) => <ProjectCard key={p.n} p={p} i={i} />)}
      </div>
    </section>
  );
}

function ProjectCard({ p, i }: { p: (typeof projects)[number]; i: number }) {
  return (
    <div className={`md:sticky`} style={{ top: `${90 + i * 20}px` }}>
      <Reveal>
        <HoverSurface tilt={5} className="grid gap-8 overflow-hidden rounded-3xl border border-border/80 bg-card p-8 shadow-xl md:grid-cols-[auto_1fr_auto] md:p-12">
          <span className="relative font-display text-6xl font-bold text-outline transition-colors duration-500 group-hover:text-primary md:text-8xl">{p.n}</span>
          <div className="relative">
            <p className="font-mono text-xs uppercase tracking-widest text-primary font-medium">{p.tag}</p>
            <h3 className="mt-2 font-display text-3xl font-bold md:text-4xl">{p.title}</h3>
            <p className="mt-4 max-w-xl text-muted-foreground leading-relaxed">{p.desc}</p>
            <div className="mt-6 flex flex-wrap gap-2">
              {p.stack.map((s) => (
                <span key={s} className="rounded-full border border-border bg-background/50 px-3.5 py-1 font-mono text-xs transition-all duration-300 hover:border-primary hover:bg-primary/10 hover:text-primary">
                  {s}
                </span>
              ))}
            </div>
            <div className="mt-8 flex flex-wrap gap-4">
              {p.link && (
                <MagneticLink href={p.link} external className="bg-primary text-primary-foreground hover:bg-primary/90">
                  <span>Live demo</span> <ArrowUpRight className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </MagneticLink>
              )}
              <MagneticLink href={p.code} external outline className="bg-transparent hover:border-primary hover:bg-primary/10 hover:text-primary">
                <Github className="mr-1.5 h-4 w-4" /> <span>Code</span> <ArrowUpRight className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </MagneticLink>
            </div>
            <div className="project-shot mt-8 overflow-hidden rounded-2xl border border-border shadow-md">
              <img src={p.img} alt={`Screenshot of ${p.title}`} loading="lazy" className="aspect-[16/9] w-full object-cover object-top" />
            </div>
          </div>
          <div className="relative self-start hidden md:block">
            <MagneticLink href={p.link || p.code} external outline label={`Open ${p.title}`} className="h-14 w-14 rounded-full p-0 flex items-center justify-center transition-all duration-300 group-hover:rotate-[-10deg] group-hover:border-primary group-hover:bg-primary group-hover:text-primary-foreground">
              <ArrowUpRight className="h-5 w-5" />
            </MagneticLink>
          </div>
        </HoverSurface>
      </Reveal>
    </div>
  );
}

function Skills() {
  return (
    <section id="skills" className="mx-auto max-w-6xl px-6 py-32 md:px-12">
      <Label n="03" t="Toolkit & Skills" />
      <h2 className="mb-14 font-display text-5xl font-bold md:text-7xl">What I work <span className="text-primary">with</span></h2>
      <div className="grid grid-cols-2 gap-5 md:grid-cols-4">
        {skills.map((s, i) => {
          const Icon = skillIcons[i] ?? Code2;
          return (
            <Reveal key={s} delay={i * 0.05}>
              <HoverSurface tilt={8} className="flex aspect-[4/3] flex-col justify-between overflow-hidden rounded-2xl border border-border/80 bg-card p-6 shadow-md transition-all duration-300 hover:shadow-xl">
                <div className="relative flex items-start justify-between">
                  <span className="font-mono text-xs text-muted-foreground font-semibold">0{i + 1}</span>
                  <div className="rounded-xl border border-border bg-background/60 p-2.5">
                    <Icon aria-hidden="true" className="skill-icon h-5 w-5 text-muted-foreground" />
                  </div>
                </div>
                <span className="relative font-display text-2xl font-bold tracking-tight transition-colors group-hover:text-primary">{s}</span>
              </HoverSurface>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}

function Contact() {
  const [time, setTime] = useState("");

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTime(now.toLocaleTimeString("en-US", { timeZone: "Asia/Karachi", hour: "2-digit", minute: "2-digit", second: "2-digit" }));
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(EMAIL);
    toast.success("Email copied to clipboard!", { description: EMAIL });
  };

  return (
    <section id="contact" className="relative overflow-hidden border-t border-border px-6 py-32 md:px-12">
      <div className="absolute -bottom-40 left-1/2 h-96 w-[80vw] -translate-x-1/2 rounded-full bg-primary/15 blur-[140px] pointer-events-none" />
      <div className="relative mx-auto max-w-6xl">
        <Label n="04" t="Contact" />
        <Reveal>
          <h2 className="font-display text-6xl font-bold leading-[0.9] md:text-[9rem]">Let's build<br /><span className="text-primary">something.</span></h2>
        </Reveal>
        <Reveal delay={0.2} className="mt-14 flex flex-wrap items-center gap-4">
          <MagneticLink href={`mailto:${EMAIL}`} className="px-8 py-4 text-sm bg-primary text-primary-foreground hover:bg-primary/90">
            <Mail className="mr-2 h-4 w-4" /> <span>Email me</span> <ArrowUpRight className="ml-1 h-4 w-4" />
          </MagneticLink>
          <MagneticLink href={GITHUB} external outline className="bg-transparent px-8 py-4 text-sm hover:border-primary hover:bg-primary/10 hover:text-primary">
            <Github className="mr-2 h-4 w-4" /> <span>GitHub</span> <ArrowUpRight className="ml-1 h-4 w-4" />
          </MagneticLink>
          <button onClick={handleCopyEmail} className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-6 py-4 font-mono text-xs uppercase tracking-widest transition-all hover:border-primary hover:bg-primary/10 hover:text-primary">
            <Copy className="h-4 w-4" /> <span>Copy Email</span>
          </button>

          <div className="w-full mt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 font-mono text-sm text-muted-foreground border-t border-border/80 pt-6">
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
              <span>Vehari, Pakistan (PKT) — <span className="text-foreground font-semibold">{time || "10:00 PM"}</span></span>
            </div>
            <p className="text-muted-foreground">Open to frontend roles and freelance projects.</p>
          </div>
        </Reveal>

        <div className="mt-28 flex flex-col justify-between gap-4 border-t border-border pt-6 font-mono text-xs text-muted-foreground md:flex-row">
          <span>© {new Date().getFullYear()} Ahmad Raza Bhatti. All rights reserved.</span>
          <span className="flex items-center gap-1.5">
            <span>Designed & built with</span> <span className="text-primary font-bold">♥</span> <span>by Ahmad</span>
          </span>
        </div>
      </div>
    </section>
  );
}
