import { useEffect, useMemo, useRef, useState, type FormEvent } from "react";
import { AnimatePresence, motion, useScroll, useSpring, useInView, type Variants } from "motion/react";
import {
  Github,
  Linkedin,
  Mail,
  Phone,
  MapPin,
  Download,
  ArrowRight,
  ArrowUp,
  Menu,
  X,
  Sun,
  Moon,
  ExternalLink,
  Code2,
  Layers,
  Server,
  Wrench,
  Database,
  BarChart2,
  Sparkles,
  Award,
  GraduationCap,
  Briefcase,
  Send,
  CheckCircle2,
} from "lucide-react";
import { toast, Toaster } from "sonner";
import projectImg from "@/assets/project-servicehub.jpg";

/* ---------------- helpers ---------------- */

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] } },
};

function Section({
  id,
  eyebrow,
  title,
  children,
}: {
  id: string;
  eyebrow?: string;
  title: React.ReactNode;
  children: React.ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  return (
    <section id={id} className="relative py-20 sm:py-28 scroll-mt-20">
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
        <motion.div
          ref={ref}
          initial="hidden"
          animate={inView ? "show" : "hidden"}
          variants={fadeUp}
          className="mb-12 text-center"
        >
          {eyebrow && (
            <span className="inline-block rounded-full border border-border/70 glass px-3 py-1 text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground">
              {eyebrow}
            </span>
          )}
          <h2 className="mt-4 text-3xl sm:text-5xl font-bold">{title}</h2>
        </motion.div>
        {children}
      </div>
    </section>
  );
}

/* ---------------- typing effect ---------------- */

function TypingRoles() {
  const roles = useMemo(
    () => ["Java Developer", "React Developer", "Full Stack Developer", "Software Engineer", "Manual Tester"],
    []
  );
  const [i, setI] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = roles[i];
    const speed = deleting ? 40 : 90;
    const t = setTimeout(() => {
      if (!deleting) {
        const next = current.slice(0, text.length + 1);
        setText(next);
        if (next === current) setTimeout(() => setDeleting(true), 1200);
      } else {
        const next = current.slice(0, text.length - 1);
        setText(next);
        if (next === "") {
          setDeleting(false);
          setI((v) => (v + 1) % roles.length);
        }
      }
    }, speed);
    return () => clearTimeout(t);
  }, [text, deleting, i, roles]);

  return (
    <span className="gradient-text">
      {text}
      <span className="ml-0.5 inline-block w-[2px] h-[1em] align-[-0.15em] bg-current" style={{ animation: "blink 1s step-end infinite" }} />
    </span>
  );
}

/* ---------------- floating particles ---------------- */

function Particles() {
  const dots = useMemo(
    () =>
      Array.from({ length: 22 }).map((_, i) => ({
        id: i,
        x: Math.random() * 100,
        y: Math.random() * 100,
        s: Math.random() * 6 + 2,
        d: Math.random() * 10 + 8,
        delay: Math.random() * 6,
      })),
    []
  );
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      {dots.map((d) => (
        <span
          key={d.id}
          className="absolute rounded-full bg-gradient-to-br from-primary/50 to-secondary/50 blur-[1px]"
          style={{
            left: `${d.x}%`,
            top: `${d.y}%`,
            width: d.s,
            height: d.s,
            animation: `float-slow ${d.d}s ease-in-out ${d.delay}s infinite`,
            opacity: 0.6,
          }}
        />
      ))}
    </div>
  );
}

/* ---------------- navbar ---------------- */

const NAV = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "certifications", label: "Certifications" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
];

function Navbar({ theme, toggleTheme }: { theme: "dark" | "light"; toggleTheme: () => void }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 20);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all ${
        scrolled ? "py-2" : "py-4"
      }`}
    >
      <div className="mx-auto max-w-6xl px-4">
        <div className={`glass rounded-2xl px-4 sm:px-6 py-3 flex items-center justify-between transition-shadow ${scrolled ? "shadow-2xl shadow-black/20" : ""}`}>
          <a href="#home" className="flex items-center gap-2">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg gradient-btn font-bold">SG</span>
            <span className="hidden sm:block font-display font-semibold">Sudarshan</span>
          </a>
          <nav className="hidden lg:flex items-center gap-1">
            {NAV.map((n) => (
              <a
                key={n.id}
                href={`#${n.id}`}
                className="rounded-lg px-3 py-1.5 text-sm text-muted-foreground hover:text-foreground hover:bg-white/5 transition"
              >
                {n.label}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <button
              onClick={toggleTheme}
              aria-label="Toggle theme"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border/60 hover:bg-white/5 transition"
            >
              {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>
            <a
              href="#contact"
              className="hidden sm:inline-flex gradient-btn gradient-btn-hover rounded-lg px-4 py-2 text-sm font-medium"
            >
              Hire me
            </a>
            <button
              onClick={() => setOpen((v) => !v)}
              aria-label="Menu"
              className="lg:hidden inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border/60"
            >
              {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>
        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              className="lg:hidden glass mt-2 rounded-2xl p-3 grid grid-cols-2 gap-1"
            >
              {NAV.map((n) => (
                <a
                  key={n.id}
                  href={`#${n.id}`}
                  onClick={() => setOpen(false)}
                  className="rounded-lg px-3 py-2 text-sm hover:bg-white/5"
                >
                  {n.label}
                </a>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}

/* ---------------- hero ---------------- */

function Hero() {
  return (
    <section id="home" className="relative min-h-[100dvh] flex items-center overflow-hidden pt-28 pb-16 bg-mesh">
      <Particles />
      <div
        aria-hidden
        className="absolute inset-0 -z-10 opacity-70"
        style={{
          background:
            "linear-gradient(120deg, oklch(0.66 0.19 255 / 0.15), oklch(0.75 0.13 210 / 0.12), oklch(0.63 0.22 300 / 0.15))",
          backgroundSize: "200% 200%",
          animation: "gradient-shift 14s ease infinite",
        }}
      />
      <div className="relative mx-auto w-full max-w-4xl px-5 sm:px-8 text-center">
        <motion.div initial="hidden" animate="show" variants={fadeUp}>
          <span className="inline-flex items-center gap-2 rounded-full glass px-3 py-1 text-xs font-medium text-muted-foreground">
            <span className="relative inline-flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-success opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-success" />
            </span>
            Available for opportunities
          </span>
          <h1 className="mt-5 text-4xl sm:text-6xl lg:text-7xl font-bold leading-[1.05]">
            Hi, I'm <span className="gradient-text">Sudarshan Gouda</span>
          </h1>
          <p className="mt-4 text-lg sm:text-2xl text-muted-foreground font-medium">
            I'm a <TypingRoles />
          </p>
          <p className="mt-4 mx-auto max-w-xl text-base sm:text-lg text-muted-foreground">
            Java Full Stack Developer • React Developer • Manual Tester. Building
            scalable, reliable and delightful software.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <a
              href="/Sudarshan_Gouda_Resume.pdf"
              download="Sudarshan_Gouda_Resume.pdf"
              className="gradient-btn gradient-btn-hover inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold"
            >
              <Download className="h-4 w-4" /> Download Resume
            </a>
            <a
              href="#projects"
              className="glass inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold hover:bg-white/5 transition"
            >
              View Projects <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-xl border border-border px-5 py-3 text-sm font-semibold hover:bg-white/5 transition"
            >
              Contact Me
            </a>
          </div>
          <div className="mt-8 flex justify-center items-center gap-3">
            {[
              { href: "https://github.com/sudu1829", label: "GitHub", Icon: Github },
              { href: "https://www.linkedin.com/in/sudarshan-gouda-9456aa378/", label: "LinkedIn", Icon: Linkedin },
              { href: "mailto:sudusirsi27@gmail.com", label: "Email", Icon: Mail },
            ].map(({ href, label, Icon }) => (
              <a
                key={label}
                href={href}
                aria-label={label}
                target="_blank"
                rel="noreferrer"
                className="glass inline-flex h-11 w-11 items-center justify-center rounded-xl hover:-translate-y-0.5 hover:text-primary transition"
              >
                <Icon className="h-5 w-5" />
              </a>
            ))}
          </div>

          {/* floating badges */}
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            <motion.div
              initial={{ y: 10, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="glass inline-flex items-center gap-2 rounded-2xl px-4 py-3 text-sm shadow-lg"
            >
              <Sparkles className="h-4 w-4 text-accent" />
              <span className="font-medium">OCI 2025 Gen AI Certified</span>
            </motion.div>
            <motion.div
              initial={{ y: 10, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.7 }}
              className="glass inline-flex items-center gap-2 rounded-2xl px-4 py-3 text-sm shadow-lg"
            >
              <Code2 className="h-4 w-4 text-primary" />
              <span className="font-medium">Java • React • MySQL</span>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

/* ---------------- about ---------------- */

const STATS = [
  { label: "Internship", value: "1" },
  { label: "Full Stack Project", value: "1" },
  { label: "Core Stack", value: "Java • React" },
  { label: "Certifications", value: "4+" },
];

function About() {
  return (
    <Section id="about" eyebrow="About" title={<>A little about <span className="gradient-text">me</span></>}>
      <div className="grid gap-8 lg:grid-cols-[1.3fr_1fr]">
        <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }} className="glass rounded-3xl p-8 leading-relaxed text-muted-foreground">
          <p>
            I'm a <span className="text-foreground font-medium">BCA graduate (2025)</span> and a certified
            Full Stack Developer with hands-on internship experience. I'm passionate about
            building scalable software with strong <span className="text-foreground">Java</span> and
            <span className="text-foreground"> React</span> fundamentals, and I love solving real-world
            problems through clean, thoughtful code.
          </p>
          <p className="mt-4">
            My focus areas are <span className="text-foreground">Software Development</span>,
            <span className="text-foreground"> Backend Development</span> and
            <span className="text-foreground"> Full Stack Engineering</span> — with a strong eye for
            quality thanks to my Manual Testing experience.
          </p>
          <div className="mt-6 flex flex-wrap gap-2">
            {["Java", "React", "MySQL", "Manual Testing", "OCI AI Certified"].map((t) => (
              <span key={t} className="rounded-full border border-border/70 bg-white/5 px-3 py-1 text-xs font-medium">
                {t}
              </span>
            ))}
          </div>
        </motion.div>
        <div className="grid grid-cols-2 gap-4">
          {STATS.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="glass rounded-2xl p-5 hover:-translate-y-1 transition"
            >
              <div className="text-2xl font-bold gradient-text">{s.value}</div>
              <div className="mt-1 text-xs uppercase tracking-widest text-muted-foreground">{s.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </Section>
  );
}

/* ---------------- skills ---------------- */

const SKILL_GROUPS: {
  title: string;
  Icon: typeof Code2;
  items: string[];
}[] = [
  {
    title: "Programming Languages",
    Icon: Code2,
    items: ["Java", "Python", "JavaScript", "SQL"],
  },
  {
    title: "Frontend",
    Icon: Layers,
    items: ["HTML5", "CSS3", "React.js", "Responsive Design"],
  },
  {
    title: "Backend",
    Icon: Server,
    items: ["Java (Spring Boot)", "REST APIs", "Object Oriented Programming"],
  },
  {
    title: "Databases",
    Icon: Database,
    items: ["MySQL", "SQL Queries", "Data Modeling"],
  },
  {
    title: "Tools & Technologies",
    Icon: Wrench,
    items: ["Git", "GitHub", "Oracle Cloud Infrastructure", "Manual Testing", "Agile", "Version Control"],
  },
  {
    title: "Data Analytics",
    Icon: BarChart2,
    items: ["Data Analysis", "Excel", "Deloitte Job Simulation", "Reporting"],
  },
];

function Skills() {
  return (
    <Section id="skills" eyebrow="Skills" title={<>Tools of the <span className="gradient-text">craft</span></>}>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {SKILL_GROUPS.map((g, i) => (
          <motion.div
            key={g.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.06, duration: 0.5, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] }}
            className="glass rounded-2xl p-6 hover:-translate-y-1 transition-transform duration-200"
          >
            {/* card header */}
            <div className="flex items-center gap-3 mb-4">
              <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl gradient-btn">
                <g.Icon className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="text-base font-semibold leading-tight">{g.title}</h3>
            </div>

            {/* skill badges */}
            <div className="flex flex-wrap gap-2">
              {g.items.map((skill) => (
                <span
                  key={skill}
                  className="rounded-full border border-border/60 bg-white/5 px-3 py-1 text-xs font-medium text-foreground/80 hover:border-primary/50 hover:text-foreground transition-colors duration-150"
                >
                  {skill}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}

/* ---------------- experience ---------------- */

function Experience() {
  const items = [
    {
      role: "Software Development Intern",
      org: "KodNest Technologies",
      period: "Jan 2023 – Mar 2023",
      bullets: [
        "Worked on Java and MySQL for backend logic and data modeling",
        "Contributed to frontend development and responsive UI polish",
        "Executed Manual Testing cycles and debugged real user flows",
        "Collaborated with senior developers through code reviews",
      ],
    },
  ];
  return (
    <Section id="experience" eyebrow="Experience" title={<>Where I've <span className="gradient-text">worked</span></>}>
      <div className="relative mx-auto max-w-3xl">
        <div className="absolute left-4 top-2 bottom-2 w-px bg-gradient-to-b from-primary via-accent to-secondary md:left-1/2" />
        {items.map((it, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="relative mb-10 md:grid md:grid-cols-2 md:gap-10"
          >
            <div className="absolute left-4 md:left-1/2 -translate-x-1/2 mt-2 h-3 w-3 rounded-full gradient-btn shadow" />
            <div className={i % 2 === 0 ? "md:pr-10 md:text-right pl-10 md:pl-0" : "md:col-start-2 md:pl-10 pl-10"}>
              <div className="glass rounded-2xl p-6">
                <div className="flex items-center gap-3 md:justify-end">
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl gradient-btn">
                    <Briefcase className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="font-semibold">{it.org}</div>
                    <div className="text-xs text-muted-foreground">{it.period}</div>
                  </div>
                </div>
                <h3 className="mt-3 text-lg font-semibold">{it.role}</h3>
                <ul className="mt-3 space-y-1.5 text-sm text-muted-foreground text-left">
                  {it.bullets.map((b) => (
                    <li key={b} className="flex gap-2"><CheckCircle2 className="mt-0.5 h-4 w-4 text-success shrink-0" /> {b}</li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}

/* ---------------- projects ---------------- */

const PROJECTS = [
  {
    title: "Service Hub Application",
    description: "A full-stack service booking platform built with Python, React.js, MySQL, HTML and CSS.",
    tech: ["Python", "React", "MySQL", "HTML", "CSS"],
    features: ["User Login", "Registration", "Home Dashboard", "Book Services", "Feedback Module", "Responsive UI", "Manual Testing"],
    github: "https://github.com/sudu1829/ServiceHub-",
    image: projectImg,
  },
];

function Projects() {
  return (
    <Section id="projects" eyebrow="Projects" title={<>Selected <span className="gradient-text">work</span></>}>
      <div className="flex flex-col gap-8">
        {PROJECTS.map((p, i) => (
          <motion.article
            key={p.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.08, duration: 0.6, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] }}
            className="glass rounded-3xl overflow-hidden grid lg:grid-cols-2"
          >
            <div className="relative group overflow-hidden">
              <img
                src={p.image}
                alt={p.title}
                width={1280}
                height={800}
                loading="lazy"
                className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background/70 via-transparent to-transparent" />
            </div>
            <div className="p-8 sm:p-10">
              <div className="flex flex-wrap gap-2">
                {p.tech.map((t) => (
                  <span key={t} className="rounded-full border border-border/70 bg-white/5 px-3 py-1 text-xs font-medium">{t}</span>
                ))}
              </div>
              <h3 className="mt-4 text-2xl sm:text-3xl font-bold">{p.title}</h3>
              <p className="mt-3 text-muted-foreground">{p.description}</p>
              <ul className="mt-4 grid grid-cols-2 gap-2 text-sm text-muted-foreground">
                {p.features.map((f) => (
                  <li key={f} className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-success shrink-0" /> {f}
                  </li>
                ))}
              </ul>
              <div className="mt-6">
                <a
                  href={p.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`View ${p.title} on GitHub`}
                  className="glass inline-flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold hover:bg-white/10 hover:-translate-y-0.5 transition"
                >
                  <Github className="h-4 w-4" /> View on GitHub
                </a>
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </Section>
  );
}

/* ---------------- certifications ---------------- */

const CERTS = [
  { title: "Java Full Stack Development", issuer: "KodNest", Icon: Code2 },
  { title: "Oracle Cloud Infrastructure 2025", issuer: "Oracle", Icon: Sparkles },
  { title: "Generative AI Professional", issuer: "Oracle", Icon: Sparkles },
  { title: "Data Analytics Job Simulation", issuer: "Deloitte Australia", Icon: Award },
];

function Certifications() {
  return (
    <Section id="certifications" eyebrow="Certifications" title={<>Credentials & <span className="gradient-text">badges</span></>}>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {CERTS.map((c, i) => (
          <motion.div
            key={c.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.06 }}
            className="glass rounded-2xl p-6 hover:-translate-y-1 transition"
          >
            <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl gradient-btn">
              <c.Icon className="h-5 w-5" />
            </div>
            <h3 className="mt-4 font-semibold">{c.title}</h3>
            <p className="text-sm text-muted-foreground mt-1">{c.issuer}</p>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}

/* ---------------- education ---------------- */

const EDU = [
  { title: "Bachelor of Computer Applications", place: "SES Shivaji Arts, Commerce & BCA College", detail: "CGPA: 8.14", year: "2025" },
  { title: "12th Standard", place: "Higher Secondary", detail: "78.8%", year: "2022" },
  { title: "10th Standard", place: "Secondary School", detail: "76.8%", year: "2020" },
];

function Education() {
  return (
    <Section id="education" eyebrow="Education" title={<>Academic <span className="gradient-text">journey</span></>}>
      <div className="relative mx-auto max-w-3xl">
        <div className="absolute left-4 top-2 bottom-2 w-px bg-gradient-to-b from-primary via-accent to-secondary" />
        {EDU.map((e, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative mb-8 pl-12"
          >
            <div className="absolute left-4 -translate-x-1/2 mt-2 h-3 w-3 rounded-full gradient-btn" />
            <div className="glass rounded-2xl p-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-3">
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl gradient-btn">
                    <GraduationCap className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-semibold">{e.title}</h3>
                    <p className="text-sm text-muted-foreground">{e.place}</p>
                  </div>
                </div>
                <span className="rounded-full border border-border/70 bg-white/5 px-3 py-1 text-xs font-medium">{e.year}</span>
              </div>
              <div className="mt-3 text-sm gradient-text font-semibold">{e.detail}</div>
            </div>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}

/* ---------------- contact ---------------- */

const CONTACT_ITEMS = [
  {
    Icon: Mail,
    label: "Email",
    value: "sudusirsi27@gmail.com",
    href: "mailto:sudusirsi27@gmail.com",
    external: false,
    description: "Drop me a line anytime",
  },
  {
    Icon: Phone,
    label: "Phone",
    value: "+91 93806 43659",
    href: "tel:+919380643659",
    external: false,
    description: "Mon – Sat, 9 AM – 7 PM IST",
  },
  {
    Icon: MapPin,
    label: "Location",
    value: "Bangalore, Karnataka, India",
    href: undefined,
    external: false,
    description: "Open to remote & on-site roles",
  },
  {
    Icon: Github,
    label: "GitHub",
    value: "github.com/sudu1829",
    href: "https://github.com/sudu1829",
    external: true,
    description: "Check out my source code",
  },
  {
    Icon: Linkedin,
    label: "LinkedIn",
    value: "linkedin.com/in/sudarshan-gouda",
    href: "https://www.linkedin.com/in/sudarshan-gouda-9456aa378/",
    external: true,
    description: "Let's connect professionally",
  },
] as const;

function Contact() {
  const [state, setState] = useState({ name: "", email: "", subject: "", message: "" });
  const [sending, setSending] = useState(false);

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!state.name.trim() || !state.email.trim() || !state.message.trim()) {
      toast.error("Please fill in name, email and message.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(state.email)) {
      toast.error("Please enter a valid email.");
      return;
    }
    setSending(true);
    await new Promise((r) => setTimeout(r, 900));
    setSending(false);
    toast.success("Message sent! I'll get back to you soon.");
    setState({ name: "", email: "", subject: "", message: "" });
  };

  const inputCls = "w-full rounded-xl border border-border bg-white/5 px-4 py-3 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/30 transition";

  return (
    <Section id="contact" eyebrow="Contact" title={<>Let's build something <span className="gradient-text">together</span></>}>
      <div className="grid gap-6 lg:grid-cols-[1fr_1.2fr]">
        {/* ---- contact info panel ---- */}
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] }}
          className="glass rounded-3xl p-8 flex flex-col gap-3"
        >
          <p className="text-sm text-muted-foreground mb-2">
            Have a project in mind or just want to say hi? I typically reply within 24 hours.
          </p>

          {CONTACT_ITEMS.map(({ Icon, label, value, href, external, description }, i) => {
            const isClickable = !!href;
            const Tag = isClickable ? "a" : "div";
            const extraProps = isClickable
              ? {
                  href,
                  ...(external
                    ? { target: "_blank", rel: "noopener noreferrer" }
                    : {}),
                  "aria-label": `${label}: ${value}`,
                }
              : {};

            return (
              <motion.div
                key={label}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.07, duration: 0.5, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] }}
              >
                <Tag
                  {...(extraProps as React.AnchorHTMLAttributes<HTMLAnchorElement>)}
                  className={[
                    "group flex items-center gap-4 rounded-2xl border border-transparent p-4",
                    "transition-all duration-200",
                    isClickable
                      ? "hover:bg-white/8 hover:border-border/60 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-primary/10 cursor-pointer"
                      : "cursor-default",
                  ].join(" ")}
                >
                  <div className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl gradient-btn shadow-sm group-hover:scale-105 transition-transform duration-200">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs uppercase tracking-widest text-muted-foreground">{label}</div>
                    <div className="mt-0.5 font-medium truncate">{value}</div>
                    <div className="text-xs text-muted-foreground/70 mt-0.5">{description}</div>
                  </div>
                  {isClickable && external && (
                    <ExternalLink className="ml-auto h-4 w-4 shrink-0 text-muted-foreground/40 group-hover:text-primary transition-colors" aria-hidden="true" />
                  )}
                </Tag>
              </motion.div>
            );
          })}
        </motion.div>

        {/* ---- contact form ---- */}
        <motion.form
          onSubmit={onSubmit}
          noValidate
          initial={{ opacity: 0, x: 24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] }}
          className="glass rounded-3xl p-8 grid gap-4"
        >
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="c-name" className="text-xs uppercase tracking-widest text-muted-foreground">Name</label>
              <input id="c-name" value={state.name} onChange={(e) => setState({ ...state, name: e.target.value })} className={inputCls} placeholder="Your name" required />
            </div>
            <div>
              <label htmlFor="c-email" className="text-xs uppercase tracking-widest text-muted-foreground">Email</label>
              <input id="c-email" type="email" value={state.email} onChange={(e) => setState({ ...state, email: e.target.value })} className={inputCls} placeholder="you@example.com" required />
            </div>
          </div>
          <div>
            <label htmlFor="c-subj" className="text-xs uppercase tracking-widest text-muted-foreground">Subject</label>
            <input id="c-subj" value={state.subject} onChange={(e) => setState({ ...state, subject: e.target.value })} className={inputCls} placeholder="What's this about?" />
          </div>
          <div>
            <label htmlFor="c-msg" className="text-xs uppercase tracking-widest text-muted-foreground">Message</label>
            <textarea id="c-msg" value={state.message} onChange={(e) => setState({ ...state, message: e.target.value })} rows={6} className={inputCls + " resize-none"} placeholder="Tell me a bit about your project..." required />
          </div>
          <button
            type="submit"
            disabled={sending}
            className="gradient-btn gradient-btn-hover inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold disabled:opacity-60"
          >
            {sending ? "Sending..." : (<>Send Message <Send className="h-4 w-4" /></>)}
          </button>
        </motion.form>
      </div>
    </Section>
  );
}

/* ---------------- footer ---------------- */

function Footer() {
  return (
    <footer className="relative border-t border-border/60 pt-12 pb-8">
      <div className="mx-auto max-w-6xl px-5 sm:px-8 grid gap-8 md:grid-cols-3">
        <div>
          <div className="flex items-center gap-2">
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg gradient-btn font-bold">SG</span>
            <span className="font-display font-semibold">Sudarshan Gouda</span>
          </div>
          <p className="mt-3 text-sm text-muted-foreground max-w-xs">
            Java Full Stack Developer • React Developer • Manual Tester. Available for entry-level Software Engineer roles.
          </p>
        </div>
        <div>
          <div className="text-sm font-semibold">Quick Links</div>
          <ul className="mt-3 grid grid-cols-2 gap-2 text-sm text-muted-foreground">
            {NAV.map((n) => (
              <li key={n.id}><a href={`#${n.id}`} className="hover:text-foreground transition">{n.label}</a></li>
            ))}
          </ul>
        </div>
        <div>
          <div className="text-sm font-semibold">Elsewhere</div>
          <div className="mt-3 flex gap-2">
            {[
              { href: "https://github.com/sudu1829", label: "GitHub", Icon: Github },
              { href: "https://www.linkedin.com/in/sudarshan-gouda-9456aa378/", label: "LinkedIn", Icon: Linkedin },
              { href: "mailto:sudusirsi27@gmail.com", label: "Email", Icon: Mail },
            ].map(({ href, label, Icon }) => (
              <a key={label} href={href} aria-label={label} target="_blank" rel="noreferrer" className="glass inline-flex h-10 w-10 items-center justify-center rounded-xl hover:text-primary hover:-translate-y-0.5 transition">
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>
      </div>
      <div className="mx-auto mt-10 max-w-6xl px-5 sm:px-8 flex flex-wrap items-center justify-between gap-3 border-t border-border/60 pt-6 text-xs text-muted-foreground">
        <p>© {new Date().getFullYear()} Sudarshan Gouda. Crafted with care.</p>
        <a href="#home" className="inline-flex items-center gap-2 rounded-full glass px-3 py-1.5 hover:text-foreground transition">
          Back to top <ArrowUp className="h-3.5 w-3.5" />
        </a>
      </div>
    </footer>
  );
}

/* ---------------- scroll progress + back to top ---------------- */

function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 20 });
  return (
    <motion.div
      style={{ scaleX, transformOrigin: "0% 50%" }}
      className="fixed top-0 left-0 right-0 z-[60] h-[3px]"
    >
      <div className="h-full w-full" style={{ background: "linear-gradient(90deg, var(--primary), var(--accent), var(--secondary))" }} />
    </motion.div>
  );
}

function BackToTop() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const on = () => setShow(window.scrollY > 600);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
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
          className="fixed bottom-6 right-6 z-50 inline-flex h-12 w-12 items-center justify-center rounded-full gradient-btn gradient-btn-hover shadow-lg"
        >
          <ArrowUp className="h-5 w-5" />
        </motion.button>
      )}
    </AnimatePresence>
  );
}

/* ---------------- loading screen ---------------- */

function LoadingScreen({ done }: { done: boolean }) {
  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-background"
        >
          <div className="text-center">
            <div className="mx-auto h-14 w-14 rounded-2xl gradient-btn animate-pulse" />
            <div className="mt-4 gradient-text text-lg font-semibold">Sudarshan Gouda</div>
            <div className="text-xs text-muted-foreground mt-1">Loading portfolio…</div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* ---------------- root ---------------- */

export default function Portfolio() {
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setLoaded(true), 700);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle("light", theme === "light");
    root.classList.toggle("dark", theme === "dark");
  }, [theme]);

  return (
    <div className="relative min-h-screen">
      <LoadingScreen done={loaded} />
      <ScrollProgress />
      <Navbar theme={theme} toggleTheme={() => setTheme((v) => (v === "dark" ? "light" : "dark"))} />
      <main>
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Certifications />
        <Education />
        <Contact />
      </main>
      <Footer />
      <BackToTop />
      <Toaster position="top-right" richColors theme={theme} />
    </div>
  );
}
