import { createFileRoute, Link } from "@tanstack/react-router";
import { motion, useScroll, useSpring, useInView, useTransform, AnimatePresence } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import {
  ArrowUp,
  
  Mail,
  Phone,
  MapPin,
  Linkedin,
  GraduationCap,
  Briefcase,
  Award,
  Sparkles,
  TrendingUp,
  BarChart3,
  Calculator,
  Landmark,
  LineChart,
  ShieldCheck,
  BookOpen,
  Users,
  Clock,
  Target,
  MessageSquare,
  Eye,
  Menu,
  X,
  ArrowUpRight,
  Quote,
} from "lucide-react";
import profilePic from "@/assets/jiya-profile.jpeg";

export const Route = createFileRoute("/")({
  component: Portfolio,
});

const NAV = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "education", label: "Education" },
  { id: "experience", label: "Experience" },
  { id: "skills", label: "Skills" },
  { id: "certifications", label: "Certifications" },
  { id: "contact", label: "Contact" },
];

const EASE = [0.22, 1, 0.36, 1] as [number, number, number, number];

const fadeUp = {
  hidden: { opacity: 0, y: 32 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: EASE } },
};

function Section({
  id,
  children,
  className = "",
}: {
  id: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <section id={id} className={`relative scroll-mt-24 py-14 md:py-24 ${className}`}>
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">{children}</div>
    </section>
  );

}

function Reveal({ children, delay = 0, className = "" }: { children: React.ReactNode; delay?: number; className?: string }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  return (
    <motion.div
      ref={ref}
      variants={fadeUp}
      initial="hidden"
      animate={inView ? "show" : "hidden"}
      transition={{ delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}


function SectionTitle({ eyebrow, title, subtitle }: { eyebrow: string; title: string; subtitle?: string }) {
  return (
    <Reveal>
      <div className="mb-10 text-center md:mb-16">
        <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.4em] text-gold sm:text-[11px] sm:tracking-[0.45em] md:mb-4">
          — {eyebrow} —
        </p>
        <h2 className="font-display text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl lg:text-6xl">
          <span className="gold-text">{title}</span>
        </h2>
        {subtitle && (
          <p className="mx-auto mt-4 max-w-2xl px-2 text-sm text-slate-soft md:mt-5 md:text-base">{subtitle}</p>
        )}
        <div className="mx-auto mt-5 h-px w-20 bg-gradient-to-r from-transparent via-gold to-transparent md:mt-6 md:w-24" />
      </div>
    </Reveal>

  );
}

function Loading() {
  return (
    <motion.div
      initial={{ opacity: 1 }}
      animate={{ opacity: 0 }}
      transition={{ duration: 0.7, delay: 1.3 }}
      onAnimationComplete={(d) => {
        if ((d as { opacity: number }).opacity === 0) {
          const el = document.getElementById("loading-screen");
          if (el) el.style.display = "none";
        }
      }}
      id="loading-screen"
      className="fixed inset-0 z-[100] flex items-center justify-center bg-navy"
    >
      <div className="flex flex-col items-center gap-6">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="grid h-20 w-20 place-items-center rounded-2xl border border-gold/40 bg-white/5"
        >
          <span className="gold-text font-display text-3xl font-bold">JM</span>
        </motion.div>
        <div className="h-px w-40 overflow-hidden bg-white/10">
          <motion.div
            initial={{ x: "-100%" }}
            animate={{ x: "100%" }}
            transition={{ duration: 1.2, ease: "easeInOut" }}
            className="h-full w-full bg-gradient-to-r from-transparent via-gold to-transparent"
          />
        </div>
      </div>
    </motion.div>
  );
}

function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.2 });
  return (
    <motion.div
      style={{ scaleX }}
      className="fixed left-0 right-0 top-0 z-[80] h-[2px] origin-left bg-gradient-to-r from-gold-soft via-gold to-gold-soft"
    />
  );
}

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");

  useEffect(() => {
    let ticking = false;
    const compute = () => {
      ticking = false;
      const y = window.scrollY;
      setScrolled((prev) => (prev !== y > 20 ? y > 20 : prev));
      let current = "home";
      for (const item of NAV) {
        const el = document.getElementById(item.id);
        if (el && el.getBoundingClientRect().top <= 120) current = item.id;
      }
      setActive((prev) => (prev !== current ? current : prev));
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(compute);
      }
    };
    compute();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);


  return (
    <motion.header
      initial={{ y: -30, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6 }}
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled ? "backdrop-blur-xl" : ""
      }`}
      style={{
        backgroundColor: scrolled ? "rgba(10,16,32,0.72)" : "transparent",
        borderBottom: scrolled ? "1px solid rgba(212,175,55,0.12)" : "1px solid transparent",
      }}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <a href="#home" className="flex items-center gap-2">
          <span className="grid h-9 w-9 place-items-center rounded-lg border border-gold/40 bg-white/5">
            <span className="gold-text font-display text-sm font-bold">JM</span>
          </span>
          <span className="hidden font-display text-sm font-semibold tracking-wide sm:inline">
            Jiya Malviya
          </span>
        </a>
        <nav className="hidden items-center gap-1 md:flex">
          {NAV.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={`relative rounded-full px-4 py-2 text-sm transition-colors ${
                active === item.id ? "text-gold" : "text-slate-soft hover:text-white"
              }`}
            >
              {item.label}
              {active === item.id && (
                <motion.span
                  layoutId="nav-active"
                  className="absolute inset-0 -z-10 rounded-full border border-gold/30 bg-gold/10"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                />
              )}
            </a>
          ))}
        </nav>
        <button
          onClick={() => setOpen((o) => !o)}
          aria-label="Toggle menu"
          className="grid h-10 w-10 place-items-center rounded-lg border border-white/10 md:hidden"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden border-t border-white/5 bg-navy/95 backdrop-blur-xl md:hidden"
          >
            <div className="mx-auto flex max-w-6xl flex-col px-6 py-4">
              {NAV.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={() => setOpen(false)}
                  className="rounded-lg px-3 py-3 text-sm text-slate-soft hover:bg-white/5 hover:text-gold"
                >
                  {item.label}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}

function TypingText({ words }: { words: string[] }) {
  const [i, setI] = useState(0);
  const [text, setText] = useState("");
  const [del, setDel] = useState(false);

  useEffect(() => {
    const current = words[i % words.length];
    const speed = del ? 45 : 85;
    const t = setTimeout(() => {
      if (!del && text === current) {
        setTimeout(() => setDel(true), 1600);
        return;
      }
      if (del && text === "") {
        setDel(false);
        setI((v) => v + 1);
        return;
      }
      setText(del ? current.slice(0, text.length - 1) : current.slice(0, text.length + 1));
    }, speed);
    return () => clearTimeout(t);
  }, [text, del, i, words]);

  return (
    <span className="gold-text">
      {text}
      <span className="ml-0.5 inline-block h-6 w-[2px] animate-pulse bg-gold align-middle" />
    </span>
  );
}

function AnimatedBackground() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      <div
        className="absolute inset-0 opacity-[0.14]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(212,175,55,0.18) 1px, transparent 1px), linear-gradient(90deg, rgba(212,175,55,0.18) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
          maskImage: "radial-gradient(ellipse at center, black 40%, transparent 75%)",
        }}
      />
      {Array.from({ length: 14 }).map((_, i) => (
        <motion.span
          key={i}
          className="absolute h-1 w-1 rounded-full bg-gold/60"
          style={{ left: `${(i * 73) % 100}%`, top: `${(i * 47) % 100}%` }}
          animate={{ y: [0, -30, 0], opacity: [0.2, 1, 0.2] }}
          transition={{ duration: 5 + (i % 5), repeat: Infinity, delay: i * 0.3 }}
        />
      ))}
      <svg
        className="absolute bottom-0 left-0 w-full opacity-30"
        viewBox="0 0 1200 300"
        preserveAspectRatio="none"
      >
        <motion.path
          d="M0,240 C150,210 250,140 380,170 C520,205 620,110 760,130 C900,150 1020,60 1200,90"
          fill="none"
          stroke="url(#lineGrad)"
          strokeWidth="2"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 3, ease: "easeInOut" }}
        />
        <defs>
          <linearGradient id="lineGrad" x1="0" x2="1">
            <stop offset="0" stopColor="#d4af37" stopOpacity="0" />
            <stop offset="0.5" stopColor="#d4af37" />
            <stop offset="1" stopColor="#d4af37" stopOpacity="0" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const opacity = useTransform(scrollYProgress, [0, 1], [1, 0]);

  return (
    <section ref={ref} id="home" className="relative flex min-h-[100svh] items-start overflow-hidden pt-24 pb-16 md:pt-28 lg:items-center lg:pb-0">
      <AnimatedBackground />
      <motion.div style={{ y, opacity }} className="mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:gap-14">

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.2, ease: EASE }}
        >
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-gold/25 bg-gold/5 px-3 py-1.5 text-[10px] text-gold-soft sm:text-xs">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-gold" />
            Available for Investment Banking Operations roles
          </div>
          <h1 className="font-display text-4xl font-bold leading-[1.05] tracking-tight sm:text-5xl md:text-6xl lg:text-7xl">
            Jiya
            <br />
            <span className="gold-text">Malviya</span>
          </h1>
          <p className="mt-4 h-7 font-display text-lg font-semibold sm:text-xl md:text-2xl md:h-8">
            <TypingText
              words={[
                "Investment Banking Operations",
                "Capital Markets Enthusiast",
                "Financial Analyst",
                "Risk & Reconciliation",
              ]}
            />
          </p>
          <p className="mt-5 max-w-xl text-sm leading-relaxed text-slate-soft sm:text-base md:mt-6 md:text-lg">
            Results-driven Bachelor of Accounting & Finance graduate with a strong foundation in
            Financial Accounting, Advanced Excel, Banking Operations, and Capital Markets.
            Passionate about transforming financial data into meaningful insights.
          </p>
          <div className="mt-7 flex flex-wrap gap-3 md:mt-8">
            <Link to="/resume" className="btn-gold inline-flex items-center gap-2 text-sm md:text-base">
              <Eye className="h-4 w-4" /> View Resume
            </Link>
          </div>
          <div className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-2 text-[10px] uppercase tracking-[0.25em] text-slate-soft sm:gap-6 sm:tracking-[0.3em] md:mt-10">
            <span>Thane, IN</span>
            <span className="hidden h-4 w-px bg-white/15 sm:inline-block" />
            <span>Class of 2026</span>
            <span className="hidden h-4 w-px bg-white/15 sm:inline-block" />
            <span>Open to Opportunities</span>
          </div>

        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.4, ease: EASE }}
          className="relative mt-4 lg:-mt-16 lg:mt-0"
        >
          <div className="relative mx-auto w-full max-w-[18rem] sm:max-w-sm lg:max-w-md">

            {/* Ornamental frame */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
              className="absolute -inset-6 rounded-full border border-dashed border-gold/25"
            />
            <div className="absolute -inset-4 rounded-[2rem] bg-gradient-to-br from-gold/30 via-gold/5 to-transparent blur-2xl" />
            <div className="relative overflow-hidden rounded-[1.75rem] border border-gold/30 bg-gradient-to-b from-white/10 to-white/[0.02] p-2 shadow-[0_30px_80px_-30px_rgba(212,175,55,0.5)]">
              <div className="relative overflow-hidden rounded-[1.4rem] bg-navy/40">
                <img
                  src={profilePic}
                  alt="Portrait of Jiya Malviya"
                  className="block h-auto w-full object-contain"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy/70 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.3em] text-gold-soft">Portfolio</p>
                    <p className="font-display text-sm font-semibold text-white">Jiya Malviya</p>
                  </div>
                  <span className="rounded-full border border-gold/40 bg-navy/60 px-2.5 py-1 text-[10px] uppercase tracking-widest text-gold backdrop-blur">
                    2026
                  </span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>

      {/* Scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4 }}
        className="pointer-events-none absolute bottom-8 left-1/2 -translate-x-1/2 text-[10px] uppercase tracking-[0.4em] text-slate-soft"
      >
        <motion.div animate={{ y: [0, 6, 0] }} transition={{ duration: 2, repeat: Infinity }}>
          Scroll
        </motion.div>
      </motion.div>
    </section>
  );
}

function FirmsMarquee() {
  const firms = [
    "JPMorgan", "Morgan Stanley", "Goldman Sachs", "Deloitte", "EY", "KPMG",
    "Barclays", "HSBC", "Citi", "BNY", "Nomura", "Credit Suisse",
    "HDFC Bank", "ICICI Bank", "Kotak Mahindra Bank", "Axis Bank", "SBI Capital Markets",
    "Yes Bank", "IDFC First Bank", "IndusInd Bank", "Bandhan Bank", "Bajaj Finserv",
    "Tata Capital", "Aditya Birla Capital", "L&T Finance", "ICICI Securities",
    "HDFC Securities", "Kotak Securities", "Motilal Oswal", "Edelweiss", "IIFL",
    "Angel One", "Zerodha", "NSE", "BSE", "NSDL", "CDSL", "CCIL", "SEBI",
  ];
  const row = [...firms, ...firms];
  return (
    <section aria-label="Aspiring firms" className="relative border-y border-white/5 bg-white/[0.015] py-8 md:py-10">
      <p className="mb-5 px-4 text-center text-[9px] font-semibold uppercase tracking-[0.35em] text-gold sm:text-[10px] sm:tracking-[0.5em] md:mb-6">
        — Aspiring to work with —
      </p>

      <div className="relative overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_15%,black_85%,transparent)]">
        <div className="marquee-track">
          {row.map((f, i) => (
            <span key={i} className="marquee-item">
              {f}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

function About() {
  const interests = [
    "Investment Banking Operations",
    "Capital Markets",
    "Clearing & Settlement",
    "Reconciliation",
    "AML / KYC",
    "Asset Management",
    "Risk Management",
    "Financial Reporting",
  ];
  return (
    <Section id="about">
      <SectionTitle
        eyebrow="Who I am"
        title="About Me"
        subtitle="A concise portrait of my background, philosophy and the direction I am building toward."
      />
      <div className="grid gap-8 lg:grid-cols-5">
        <Reveal className="lg:col-span-3">
          <div className="glass glass-hover relative overflow-hidden p-6 sm:p-8 lg:p-10 h-full">
            <Quote className="absolute right-6 top-6 h-10 w-10 text-gold/20" />
            <p className="text-base leading-relaxed text-slate-soft md:text-lg">
              I am an Accounting & Finance graduate currently pursuing the{" "}
              <span className="text-white">Certified Investment Banking Operations Professional</span>{" "}
              program at Imarticus Learning. My work sits at the intersection of precision,
              analysis and structured problem-solving.
            </p>
            <p className="mt-5 text-base leading-relaxed text-slate-soft md:text-lg">
              I enjoy working with financial data, refining operational processes and continuously
              learning about global markets — driven by a quiet obsession with getting the numbers
              exactly right.
            </p>
            <div className="mt-8 flex flex-wrap gap-3 border-t border-white/10 pt-6">
              <div className="text-xs uppercase tracking-[0.3em] text-slate-soft">Based in</div>
              <div className="text-xs font-semibold text-white">Thane, India</div>
              <span className="h-4 w-px bg-white/10" />
              <div className="text-xs uppercase tracking-[0.3em] text-slate-soft">Class of</div>
              <div className="text-xs font-semibold text-white">2026</div>
            </div>
          </div>
        </Reveal>
        <Reveal delay={0.1} className="lg:col-span-2">
          <div className="interest-card h-full">
            <div className="interest-card-glass" />
            <div className="interest-card-content">
              <p className="mb-5 text-xs font-semibold uppercase tracking-[0.3em] text-gold">
                Areas of Interest
              </p>
              <ul className="space-y-3">
                {interests.map((it, i) => (
                  <motion.li
                    key={it}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.05 }}
                    className="flex items-center gap-3 text-sm text-white/90"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-gold" />
                    {it}
                  </motion.li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>
      </div>

    </Section>
  );
}

const EDUCATION = [
  {
    title: "Certified Investment Banking Operations Professional",
    org: "Imarticus Learning",
    year: "2026 · Ongoing",
    topics: [
      "Trade Life Cycle",
      "Listed & OTC Markets",
      "Reconciliation",
      "Clearing & Settlement",
      "AML / KYC",
      "Asset Management",
      "Risk Management",
      "Equity Market Operations",
    ],
  },
  {
    title: "Bachelor of Accounting & Finance",
    org: "Mulund College of Commerce",
    year: "2026",
    meta: "CGPI 6.73",
  },
  {
    title: "HSC — Higher Secondary",
    org: "Maharashtra State Board",
    year: "2023",
    meta: "First Class with Distinction",
  },
  {
    title: "SSC — Secondary School",
    org: "Maharashtra State Board",
    year: "2021",
    meta: "First Class with Distinction",
  },
];

function Education() {
  return (
    <Section id="education">
      <SectionTitle
        eyebrow="Academic Journey"
        title="Education"
        subtitle="A structured progression from foundational accounting to specialised investment banking operations."
      />
      <div className="relative">
        <div className="absolute left-4 top-0 h-full w-px bg-gradient-to-b from-transparent via-gold/40 to-transparent md:left-1/2" />
        <div className="space-y-10">
          {EDUCATION.map((e, i) => (
            <Reveal key={e.title} delay={i * 0.05}>
              <div
                className={`relative flex flex-col gap-4 md:flex-row ${
                  i % 2 === 0 ? "md:justify-start" : "md:justify-end"
                }`}
              >
                <motion.span
                  whileInView={{ scale: [0, 1.3, 1] }}
                  transition={{ duration: 0.5 }}
                  viewport={{ once: true }}
                  className="absolute left-4 top-6 grid h-3 w-3 -translate-x-1/2 place-items-center rounded-full bg-gold shadow-[0_0_0_6px_rgba(212,175,55,0.15)] md:left-1/2"
                />
                <div
                  className={`ml-10 md:ml-0 md:w-[46%] ${i % 2 === 0 ? "md:mr-auto md:pr-10" : "md:ml-auto md:pl-10"}`}
                >
                  <div className="glass glass-hover p-6">
                    <div className="mb-3 flex items-center gap-2 text-xs text-gold">
                      <GraduationCap className="h-4 w-4" />
                      <span className="uppercase tracking-widest">{e.year}</span>
                    </div>
                    <h3 className="font-display text-lg font-semibold text-white">{e.title}</h3>
                    <p className="mt-1 text-sm text-slate-soft">{e.org}</p>
                    {e.meta && (
                      <p className="mt-3 inline-block rounded-full border border-gold/30 bg-gold/5 px-3 py-1 text-xs text-gold-soft">
                        {e.meta}
                      </p>
                    )}
                    {e.topics && (
                      <div className="mt-4 flex flex-wrap gap-2">
                        {e.topics.map((t) => (
                          <span
                            key={t}
                            className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-white/80"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  );
}

function Experience() {
  const highlights = [
    { label: "Internship", value: "Finance" },
    { label: "Tooling", value: "Advanced Excel" },
    { label: "Focus", value: "Reporting" },
    { label: "Duration", value: "Apr – May 2025" },
  ];
  const responsibilities = [
    "Recorded financial data using Advanced Excel",
    "Worked with VLOOKUP, SUMIF and financial formulas",
    "Assisted in bookkeeping operations",
    "Managed Accounts Payable & Accounts Receivable",
    "Prepared sales and expense reports",
    "Supported management with financial reporting",
  ];
  return (
    <Section id="experience">
      <SectionTitle
        eyebrow="Professional"
        title="Work Experience"
        subtitle="Hands-on exposure to the everyday realities of finance operations."
      />
      <Reveal>
        <div className="glass p-6 sm:p-8 md:p-10">
          <div className="flex flex-col gap-4 border-b border-white/10 pb-6 md:flex-row md:items-start md:justify-between">
            <div className="flex items-start gap-4">
              <div className="grid h-12 w-12 shrink-0 place-items-center rounded-xl border border-gold/30 bg-gold/10 text-gold">
                <Briefcase className="h-5 w-5" />
              </div>
              <div className="min-w-0">
                <h3 className="font-display text-xl font-semibold text-white">Finance Intern</h3>
                <p className="mt-1 text-sm text-gold-soft">PETERS WORLDWIDE Pvt. Ltd.</p>
              </div>
            </div>
            <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs uppercase tracking-widest text-slate-soft">
              April 2025 – May 2025
            </span>
          </div>
          <ul className="mt-6 grid gap-3 md:grid-cols-2">
            {responsibilities.map((r, i) => (
              <motion.li
                key={r}
                initial={{ opacity: 0, x: -12 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="flex items-start gap-3 text-sm text-white/85"
              >
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
                {r}
              </motion.li>
            ))}
          </ul>
        </div>
      </Reveal>
      <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-4">
        {highlights.map((s, i) => (
          <Reveal key={s.label} delay={i * 0.08}>
            <div className="glass glass-hover p-6 text-center">
              <p className="gold-text font-display text-xl font-semibold md:text-2xl">
                {s.value}
              </p>
              <p className="mt-2 text-[10px] uppercase tracking-[0.3em] text-slate-soft">{s.label}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

const TECH_SKILLS: { name: string; icon: React.ElementType; sub?: string[] }[] = [
  {
    name: "Advanced Excel",
    icon: Calculator,
    sub: ["VLOOKUP", "Pivot Tables", "SUMIF", "Conditional Formatting"],
  },
  { name: "Financial Accounting", icon: BookOpen, sub: ["Journal Entries", "Ledgers", "Trial Balance"] },
  { name: "Reconciliation", icon: ShieldCheck, sub: ["Bank Recon", "Nostro / Vostro", "Break Analysis"] },
  { name: "Equity Capital Markets", icon: LineChart, sub: ["IPO", "FPO", "Rights Issue"] },
  { name: "Debt Capital Markets", icon: Landmark, sub: ["Bonds", "Debentures", "Fixed Income"] },
  { name: "Fund Accounting", icon: Calculator, sub: ["NAV", "Expense Ratios"] },
  { name: "Book Building Process", icon: TrendingUp, sub: ["Price Discovery", "Order Book"] },
  { name: "Financial Reporting", icon: BarChart3, sub: ["P&L", "Balance Sheet", "MIS"] },
];

const SOFT_SKILLS = [
  { name: "Teamwork", icon: Users },
  { name: "Communication", icon: MessageSquare },
  { name: "Leadership", icon: Sparkles },
  { name: "Time Management", icon: Clock },
  { name: "Adaptability", icon: Target },
  { name: "Attention to Detail", icon: Eye },
];

function Skills() {
  return (
    <Section id="skills">
      <SectionTitle
        eyebrow="Capabilities"
        title="Skills"
        subtitle="A blend of technical fluency and the operational discipline expected on a banking floor."
      />
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {TECH_SKILLS.map((s, i) => (
          <Reveal key={s.name} delay={i * 0.04}>
            <div className="skill-card group">
              <svg className="border-lines" preserveAspectRatio="none" viewBox="0 0 600 320" xmlns="http://www.w3.org/2000/svg">
                <line className="top" x1="0" y1="0" x2="600" y2="0" />
                <line className="left" x1="0" y1="320" x2="0" y2="-960" />
                <line className="bottom" x1="600" y1="320" x2="0" y2="320" />
                <line className="right" x1="600" y1="0" x2="600" y2="960" />
              </svg>
              <div className="skill-inner">
                <div className="skill-icon">
                  <s.icon className="h-6 w-6" />
                </div>
                <h3 className="font-display text-base font-semibold text-white">{s.name}</h3>
                {s.sub && (
                  <div className="skill-sub">
                    {s.sub.map((sub) => (
                      <span key={sub}>{sub}</span>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </Reveal>
        ))}
      </div>
      <div className="mt-16">
        <Reveal>
          <p className="mb-6 text-center text-xs font-semibold uppercase tracking-[0.35em] text-gold">
            Soft Skills
          </p>
        </Reveal>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
          {SOFT_SKILLS.map((s, i) => (
            <Reveal key={s.name} delay={i * 0.05}>
              <div className="skill-chip group">
                <svg className="border-lines" preserveAspectRatio="none" viewBox="0 0 200 140" xmlns="http://www.w3.org/2000/svg">
                  <line className="top" x1="0" y1="0" x2="200" y2="0" />
                  <line className="left" x1="0" y1="140" x2="0" y2="-360" />
                  <line className="bottom" x1="200" y1="140" x2="0" y2="140" />
                  <line className="right" x1="200" y1="0" x2="200" y2="360" />
                </svg>
                <div className="m-auto flex flex-col items-center gap-3 text-center relative z-10">
                  <div className="grid h-11 w-11 place-items-center rounded-xl border border-gold/40 bg-gold/10 text-gold">
                    <s.icon className="h-5 w-5" />
                  </div>
                  <span className="text-sm font-medium text-white">{s.name}</span>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>

    </Section>
  );
}

function Certifications() {
  return (
    <Section id="certifications">
      <SectionTitle eyebrow="Credentials" title="Certifications" />
      <Reveal>
        <div className="mx-auto max-w-2xl">
          <div className="glass glass-hover relative overflow-hidden p-6 sm:p-8 md:p-10">
            <div className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-gold/20 blur-3xl" />
            <div className="relative flex flex-col items-start gap-5">
              <div className="flex items-center gap-3">
                <div className="grid h-14 w-14 place-items-center rounded-xl border border-gold/40 bg-gradient-to-br from-gold/20 to-transparent text-gold">
                  <Award className="h-6 w-6" />
                </div>
                <span className="rounded-full border border-gold/40 bg-gold/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-widest text-gold">
                  Currently Pursuing
                </span>
              </div>
              <div>
                <h3 className="font-display text-2xl font-semibold text-white">
                  Certified Investment Banking Operations Professional
                </h3>
                <p className="mt-2 text-sm text-slate-soft">Imarticus Learning · Expected 2026</p>
              </div>
              <p className="text-sm leading-relaxed text-white/80">
                Industry-recognized program covering Trade Life Cycle, Clearing & Settlement,
                Reconciliation, Risk Management, AML/KYC and Equity Market Operations —
                preparing for roles at global investment banks.
              </p>
            </div>
          </div>
        </div>
      </Reveal>
    </Section>
  );
}

function Contact() {
  const info = [
    { icon: Mail, label: "Email", value: "jiyamalviya4@gmail.com", href: "mailto:jiyamalviya4@gmail.com" },
    { icon: Phone, label: "Phone", value: "+91 87794 68269", href: "tel:+918779468269" },
    {
      icon: Linkedin,
      label: "LinkedIn",
      value: "linkedin.com/in/jiya-malviya",
      href: "https://www.linkedin.com/in/jiya-malviya-3b76732b8",
    },
    { icon: MapPin, label: "Location", value: "Thane, India", href: "#" },
  ];
  return (
    <Section id="contact">
      <SectionTitle
        eyebrow="Let's Connect"
        title="Get In Touch"
        subtitle="Open to opportunities in Investment Banking Operations, Capital Markets and Financial Analysis."
      />
      <Reveal>
        <div className="mx-auto max-w-4xl">
          <div className="glass relative overflow-hidden p-6 sm:p-8 md:p-12">
            <div className="absolute -left-20 -top-20 h-56 w-56 rounded-full bg-gold/15 blur-3xl" />
            <div className="absolute -bottom-24 -right-16 h-64 w-64 rounded-full bg-blue-500/10 blur-3xl" />
            <div className="relative">
              <div className="mb-10 text-center">
                <p className="mx-auto max-w-xl text-base leading-relaxed text-white/85 md:text-lg">
                  Available for internships and full-time opportunities in Investment Banking
                  Operations, Capital Markets, and Financial Analysis. Kindly reach out via email
                  or LinkedIn for professional inquiries.
                </p>
                <div className="mt-6 flex flex-wrap justify-center gap-3">
                  <a
                    href="mailto:jiyamalviya4@gmail.com"
                    className="btn-gold inline-flex items-center gap-2"
                  >
                    <Mail className="h-4 w-4" /> Email
                  </a>
                  <a
                    href="https://www.linkedin.com/in/jiya-malviya-3b76732b8"
                    target="_blank"
                    rel="noreferrer"
                    className="btn-outline-gold inline-flex items-center gap-2"
                  >
                    <Linkedin className="h-4 w-4" /> LinkedIn
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                {info.map((c, i) => (
                  <motion.a
                    key={c.label}
                    href={c.href}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.08 }}
                    whileHover={{ y: -3 }}
                    className="group flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-5 transition-colors hover:border-gold/40 hover:bg-white/[0.06]"
                  >
                    <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-gold/30 bg-gold/10 text-gold transition-transform group-hover:scale-110">
                      <c.icon className="h-5 w-5" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-[10px] uppercase tracking-[0.3em] text-slate-soft">
                        {c.label}
                      </p>
                      <p className="truncate text-sm font-medium text-white">{c.value}</p>
                    </div>
                    <ArrowUpRight className="h-4 w-4 text-slate-soft transition-colors group-hover:text-gold" />
                  </motion.a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </Reveal>
    </Section>
  );
}

function ThankYou() {
  return (
    <section className="relative overflow-hidden py-16 md:py-24">
      <div className="mx-auto flex max-w-6xl flex-col items-center px-6 text-center">
        <Reveal>
          <p className="mb-8 text-[11px] font-semibold uppercase tracking-[0.45em] text-gold">
            — With Gratitude —
          </p>
        </Reveal>
        <Reveal delay={0.1}>
          <div className="envelope-card group">
            <div className="letter">
              <p className="font-display text-xl font-semibold tracking-tight text-navy md:text-2xl">
                Thank You
              </p>
              <p className="mt-3 max-w-[280px] text-center text-[12px] leading-relaxed text-slate-700 md:text-[13px] md:max-w-[320px]">
                Thanks for visiting my portfolio. I sincerely appreciate your time and consideration, and I look forward to contributing to your organization's success.
              </p>
              <p className="mt-auto text-[10px] uppercase tracking-[0.3em] text-navy/70">
                — JIYA MALVIYA
              </p>
            </div>
            <div className="flap flap-left" />
            <div className="flap flap-right" />
            <div className="flap flap-bottom" />
            <div className="flap flap-top" />
            <div className="seal">JM</div>
          </div>
        </Reveal>

      </div>
    </section>
  );
}

function BackToTop() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 500);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <AnimatePresence>
      {show && (
        <motion.button
          initial={{ opacity: 0, scale: 0.6 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.6 }}
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          aria-label="Back to top"
          className="fixed bottom-6 right-6 z-40 grid h-12 w-12 place-items-center rounded-full border border-gold/40 bg-navy/80 text-gold shadow-[0_10px_30px_-10px_rgba(212,175,55,0.6)] backdrop-blur-md hover:bg-gold hover:text-navy"
        >
          <ArrowUp className="h-5 w-5" />
        </motion.button>
      )}
    </AnimatePresence>
  );
}

function Footer() {
  return (
    <footer className="border-t border-white/5 py-10">
      <div className="mx-auto flex max-w-6xl items-center justify-center px-6 text-xs text-slate-soft">
        <p>© 2026 Jiya Malviya. All rights reserved.</p>
      </div>
    </footer>
  );
}

function Portfolio() {
  return (
    <>
      <Loading />
      <ScrollProgress />
      <Navbar />
      <main>
        <Hero />
        <FirmsMarquee />
        <About />
        <Education />
        <Experience />
        <Skills />
        <Certifications />
        <Contact />
        <ThankYou />
      </main>
      <Footer />
      <BackToTop />
    </>
  );
}
