import { useState, useEffect, useRef } from "react";
import {
  Menu, X, ChevronDown, Star, ArrowRight, Check,
  Phone, Mail, MapPin, MessageCircle, ExternalLink,
  TrendingUp, Users, Target, Lightbulb, Clock, Shield,
  BarChart2, Search, Palette, Globe, BookOpen, Database,
  Instagram, Facebook, Linkedin, Youtube, Twitter,
  Zap, Award, Eye, Layers, PieChart,
  ChevronLeft, ChevronRight, Play, Plus,
} from "lucide-react";
import logoImg from "../imports/458089116_122105097374494469_4797039805959080935_n.jpg";

/* ── helpers ──────────────────────────────────────────────────────────────── */

function scrollTo(id: string) {
  document.querySelector(id)?.scrollIntoView({ behavior: "smooth" });
}

function Badge({ children }: { children: React.ReactNode }) {
  return (
    <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#8FE9F5]/25 bg-[#8FE9F5]/5 mb-5">
      <span className="w-1.5 h-1.5 rounded-full bg-[#8FE9F5] animate-pulse" />
      <span className="text-[#8FE9F5] text-[11px] tracking-[0.14em] uppercase font-medium" style={{ fontFamily: "Poppins,sans-serif" }}>
        {children}
      </span>
    </div>
  );
}

function H2({ children, hi }: { children: React.ReactNode; hi?: string }) {
  return (
    <h2 className="text-4xl md:text-5xl font-extrabold text-white leading-tight" style={{ fontFamily: "Poppins,sans-serif" }}>
      {children}
      {hi && <span className="bg-gradient-to-r from-[#8FE9F5] via-[#4F46FF] to-[#7C3AED] bg-clip-text text-transparent"> {hi}</span>}
    </h2>
  );
}

function Card({ children, className = "", glow = false }: { children: React.ReactNode; className?: string; glow?: boolean }) {
  return (
    <div className={`rounded-2xl border border-white/10 bg-white/[0.04] backdrop-blur-md transition-all duration-300 hover:border-[#8FE9F5]/25 ${glow ? "hover:shadow-[0_0_36px_rgba(79,70,255,0.14)]" : ""} ${className}`}>
      {children}
    </div>
  );
}

function Btn({ children, outline = false, className = "", onClick }: { children: React.ReactNode; outline?: boolean; className?: string; onClick?: () => void }) {
  return (
    <button
      onClick={onClick}
      className={`relative inline-flex items-center gap-2 px-7 py-3.5 rounded-full text-sm font-semibold transition-all duration-300 overflow-hidden group ${
        !outline
          ? "bg-gradient-to-r from-[#4F46FF] to-[#7C3AED] text-white shadow-[0_0_28px_rgba(79,70,255,0.4)] hover:shadow-[0_0_48px_rgba(79,70,255,0.65)] hover:scale-105"
          : "border border-[#8FE9F5]/40 text-[#8FE9F5] hover:border-[#8FE9F5] hover:bg-[#8FE9F5]/10 hover:scale-105"
      } ${className}`}
      style={{ fontFamily: "Poppins,sans-serif" }}
    >
      {!outline && <span className="absolute inset-0 bg-gradient-to-r from-[#6366f1] to-[#8b5cf6] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />}
      <span className="relative flex items-center gap-2">{children}</span>
    </button>
  );
}

/* ── Nav ──────────────────────────────────────────────────────────────────── */

const LINKS = [
  { label: "About", href: "#about" },
  { label: "Services", href: "#services", sub: ["Digital Marketing","Graphic Design","SEO","Social Media","Website Design","Branding","User Research","Statistical Analysis"] },
  { label: "Portfolio", href: "#portfolio" },
  { label: "Courses", href: "#courses" },
  { label: "Pricing", href: "#pricing" },
  { label: "Contact", href: "#contact" },
];

function Nav() {
  const [solid, setSolid] = useState(false);
  const [mob, setMob] = useState(false);
  const [sub, setSub] = useState<string | null>(null);
  const [prog, setProg] = useState(0);

  useEffect(() => {
    const fn = () => {
      setSolid(window.scrollY > 50);
      const d = document.documentElement;
      setProg((window.scrollY / (d.scrollHeight - d.clientHeight)) * 100);
    };
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  return (
    <>
      <div className="fixed top-0 left-0 z-[70] h-[2px] bg-gradient-to-r from-[#8FE9F5] via-[#4F46FF] to-[#7C3AED] transition-all duration-150" style={{ width: `${prog}%` }} />
      <nav className={`fixed top-0.5 left-0 right-0 z-50 transition-all duration-500 ${solid ? "bg-[#081C3A]/95 backdrop-blur-xl shadow-[0_4px_40px_rgba(0,0,0,0.45)] border-b border-white/5" : ""}`}>
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between py-4">
          <a href="#" className="flex items-center gap-3">
            <img src={logoImg} alt="UZ Ansari" className="w-10 h-10 rounded-lg object-cover" />
            <div className="hidden sm:block leading-tight">
              <div className="text-white font-bold text-sm" style={{ fontFamily: "Poppins,sans-serif" }}>UZ ANSARI'S</div>
              <div className="text-[#8FE9F5] text-[10px] tracking-[0.2em]" style={{ fontFamily: "Poppins,sans-serif" }}>MARKETING</div>
            </div>
          </a>

          <div className="hidden lg:flex items-center gap-6">
            {LINKS.map((n) => (
              <div key={n.label} className="relative" onMouseEnter={() => n.sub && setSub(n.label)} onMouseLeave={() => setSub(null)}>
                <button
                  onClick={() => !n.sub && scrollTo(n.href)}
                  className="flex items-center gap-1 text-sm text-white/75 hover:text-[#8FE9F5] transition-colors py-2"
                  style={{ fontFamily: "Poppins,sans-serif" }}
                >
                  {n.label}{n.sub && <ChevronDown className="w-3.5 h-3.5" />}
                </button>
                {n.sub && sub === n.label && (
                  <div className="absolute top-full left-1/2 -translate-x-1/2 mt-1 w-52 rounded-xl border border-white/10 bg-[#0F172A]/98 backdrop-blur-xl shadow-2xl p-1.5 z-50">
                    {n.sub.map((s) => (
                      <button key={s} onClick={() => scrollTo("#services")} className="w-full text-left px-3 py-2 rounded-lg text-xs text-white/60 hover:text-[#8FE9F5] hover:bg-white/5 transition-all" style={{ fontFamily: "Inter,sans-serif" }}>{s}</button>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>

          <Btn className="hidden lg:inline-flex" onClick={() => scrollTo("#contact")}>Book Free Call <ArrowRight className="w-4 h-4" /></Btn>

          <button className="lg:hidden text-white p-2" onClick={() => setMob(!mob)}>
            {mob ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {mob && (
          <div className="lg:hidden bg-[#0F172A]/98 backdrop-blur-xl border-t border-white/5 px-6 py-4 space-y-1">
            {LINKS.map((n) => (
              <button key={n.label} onClick={() => { scrollTo(n.href); setMob(false); }} className="w-full text-left px-3 py-3 text-white/75 hover:text-[#8FE9F5] text-sm rounded-lg hover:bg-white/5 transition-all" style={{ fontFamily: "Poppins,sans-serif" }}>
                {n.label}
              </button>
            ))}
            <div className="pt-2"><Btn className="w-full justify-center" onClick={() => { scrollTo("#contact"); setMob(false); }}>Book Free Call</Btn></div>
          </div>
        )}
      </nav>
    </>
  );
}

/* ── Hero ─────────────────────────────────────────────────────────────────── */

function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20 bg-[#081C3A]">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-[#4F46FF]/20 rounded-full blur-[140px]" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[#7C3AED]/18 rounded-full blur-[120px]" />
        <div className="absolute top-1/2 right-1/3 w-72 h-72 bg-[#8FE9F5]/8 rounded-full blur-[100px]" />
      </div>
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: "linear-gradient(rgba(143,233,245,1) 1px,transparent 1px),linear-gradient(90deg,rgba(143,233,245,1) 1px,transparent 1px)", backgroundSize: "64px 64px" }} />

      {/* Floating stat cards */}
      {[
        { cls: "top-32 left-8 md:left-20", d: "0s",   Icon: TrendingUp, title: "Reach Growth",    val: "+350%" },
        { cls: "top-44 right-8 md:right-20", d: "1.5s", Icon: BarChart2,  title: "ROI Delivered",  val: "5X" },
        { cls: "bottom-44 left-8 md:left-24", d: "0.8s", Icon: Users,     title: "Happy Clients",  val: "100+" },
        { cls: "bottom-56 right-8 md:right-24", d: "2s", Icon: Zap,       title: "Leads Generated", val: "+220%" },
      ].map(({ cls, d, Icon, title, val }, i) => (
        <div key={i} className={`absolute hidden md:flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 backdrop-blur-md px-4 py-3 shadow-xl ${cls}`} style={{ animation: `uzFloat 6s ease-in-out infinite`, animationDelay: d }}>
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#4F46FF] to-[#7C3AED] flex items-center justify-center flex-shrink-0"><Icon className="w-4 h-4 text-white" /></div>
          <div>
            <div className="text-white/55 text-[10px]" style={{ fontFamily: "Inter,sans-serif" }}>{title}</div>
            <div className="text-[#8FE9F5] text-sm font-bold" style={{ fontFamily: "Poppins,sans-serif" }}>{val}</div>
          </div>
        </div>
      ))}

      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        <Badge>Full-Service Digital Marketing Agency</Badge>
        <h1 className="text-5xl md:text-6xl lg:text-[72px] font-black text-white leading-[1.08] mb-6" style={{ fontFamily: "Poppins,sans-serif" }}>
          Helping Brands Grow Through{" "}
          <span className="bg-gradient-to-r from-[#8FE9F5] via-[#4F46FF] to-[#7C3AED] bg-clip-text text-transparent">Smart Marketing</span>{" "}
          & User Research
        </h1>
        <p className="text-lg text-white/55 max-w-2xl mx-auto mb-10 leading-relaxed" style={{ fontFamily: "Inter,sans-serif" }}>
          UZ Ansari's Marketing helps startups, businesses, entrepreneurs, researchers, and brands grow using creative strategies, digital marketing, user research, branding, and performance-driven campaigns.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
          <Btn onClick={() => scrollTo("#contact")}>Book Free Consultation <ArrowRight className="w-4 h-4" /></Btn>
          <Btn outline onClick={() => scrollTo("#portfolio")}><Play className="w-4 h-4" /> View Portfolio</Btn>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 max-w-3xl mx-auto">
          {[{ n: "100+", l: "Projects Completed" }, { n: "95%", l: "Client Satisfaction" }, { n: "10M+", l: "Audience Reached" }, { n: "5+", l: "Years Experience" }].map(({ n, l }) => (
            <div key={l} className="rounded-xl border border-white/10 bg-white/5 backdrop-blur-md px-4 py-4 text-center">
              <div className="text-2xl font-black bg-gradient-to-r from-[#8FE9F5] to-[#4F46FF] bg-clip-text text-transparent" style={{ fontFamily: "Poppins,sans-serif" }}>{n}</div>
              <div className="text-white/45 text-xs mt-1" style={{ fontFamily: "Inter,sans-serif" }}>{l}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-28 bg-gradient-to-t from-[#081C3A] to-transparent pointer-events-none" />
      <style>{`@keyframes uzFloat{0%,100%{transform:translateY(0)}50%{transform:translateY(-12px)}}`}</style>
    </section>
  );
}

/* ── About ────────────────────────────────────────────────────────────────── */

function About() {
  const ref = useRef<HTMLDivElement>(null);
  const [vis, setVis] = useState(false);
  useEffect(() => {
    const o = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVis(true); }, { threshold: 0.15 });
    if (ref.current) o.observe(ref.current);
    return () => o.disconnect();
  }, []);

  return (
    <section id="about" className="relative py-24 bg-[#0F172A] overflow-hidden">
      <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-[#4F46FF]/10 rounded-full blur-[130px] pointer-events-none" />
      <div className="max-w-7xl mx-auto px-6" ref={ref}>
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className={`transition-all duration-700 ${vis ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-8"}`}>
            <Badge>About Us</Badge>
            <H2 hi="Creative Agency">{"We're a"}</H2>
            <p className="text-white/55 mt-5 mb-8 leading-relaxed text-sm" style={{ fontFamily: "Inter,sans-serif" }}>
              UZ Ansari's Marketing is a creative digital marketing agency helping brands grow through smart strategies, creative content, user research, and result-driven campaigns. We blend technology, creativity, and data to deliver measurable impact for every client.
            </p>
            <div className="space-y-4">
              {[
                { Icon: Eye,    title: "Our Vision",  text: "To become a trusted and innovative digital marketing agency helping brands stand out globally.", grad: "from-[#4F46FF] to-[#7C3AED]" },
                { Icon: Target, title: "Our Mission", text: "Deliver creative, smart, and result-driven marketing solutions that increase brand value, audience engagement, and measurable business growth.", grad: "from-[#8FE9F5] to-[#4F46FF]" },
              ].map(({ Icon, title, text, grad }) => (
                <Card key={title} className="flex gap-4 items-start p-5">
                  <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${grad} flex items-center justify-center flex-shrink-0`}><Icon className="w-5 h-5 text-white" /></div>
                  <div>
                    <div className="text-white font-semibold text-sm mb-1" style={{ fontFamily: "Poppins,sans-serif" }}>{title}</div>
                    <div className="text-white/55 text-sm leading-relaxed" style={{ fontFamily: "Inter,sans-serif" }}>{text}</div>
                  </div>
                </Card>
              ))}
            </div>
          </div>

          <div className={`transition-all duration-700 delay-200 ${vis ? "opacity-100 translate-x-0" : "opacity-0 translate-x-8"}`}>
            <div className="text-[#8FE9F5] text-xs tracking-[0.2em] uppercase font-semibold text-center mb-6" style={{ fontFamily: "Poppins,sans-serif" }}>Core Values</div>
            <div className="grid grid-cols-2 gap-4">
              {[
                { Icon: Zap,       label: "Strategy",   desc: "Data-backed plans that deliver real results",   grad: "from-[#4F46FF] to-[#6366f1]" },
                { Icon: Lightbulb, label: "Creativity",  desc: "Bold ideas that make brands unforgettable",    grad: "from-[#7C3AED] to-[#9333ea]" },
                { Icon: TrendingUp,label: "Growth",      desc: "Sustainable scaling for every client",         grad: "from-[#8FE9F5] to-[#4F46FF]" },
                { Icon: Award,     label: "Success",     desc: "Excellence in every campaign we run",          grad: "from-[#4F46FF] to-[#7C3AED]" },
              ].map(({ Icon, label, desc, grad }) => (
                <Card key={label} glow className="p-5 text-center group cursor-default">
                  <div className={`w-14 h-14 mx-auto mb-4 rounded-2xl bg-gradient-to-br ${grad} flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300`}><Icon className="w-7 h-7 text-white" /></div>
                  <div className="text-white font-semibold text-sm mb-1.5" style={{ fontFamily: "Poppins,sans-serif" }}>{label}</div>
                  <div className="text-white/45 text-xs leading-relaxed" style={{ fontFamily: "Inter,sans-serif" }}>{desc}</div>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── Why Us ───────────────────────────────────────────────────────────────── */

function WhyUs() {
  const items = [
    { Icon: Users,       title: "Client Focused",      desc: "Your goals are always our priority in every decision." },
    { Icon: TrendingUp,  title: "Result Driven",        desc: "We focus on measurable growth and real ROI." },
    { Icon: Lightbulb,   title: "Creative Solutions",   desc: "Innovative marketing ideas that actually work." },
    { Icon: Clock,       title: "Reliable & On Time",   desc: "Quality work delivered consistently and on schedule." },
    { Icon: Shield,      title: "Transparent",          desc: "Clear reporting and regular progress updates always." },
    { Icon: Search,      title: "Research First",       desc: "Every strategy starts with deep audience understanding." },
  ];
  return (
    <section className="relative py-24 bg-[#081C3A] overflow-hidden">
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-56 bg-[#4F46FF]/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-14"><Badge>Why Choose Us</Badge><H2 hi="Different">What Makes Us</H2></div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {items.map(({ Icon, title, desc }) => (
            <Card key={title} glow className="flex gap-4 items-start p-6 group cursor-default">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#4F46FF]/25 to-[#7C3AED]/25 border border-[#4F46FF]/25 flex items-center justify-center flex-shrink-0 group-hover:from-[#4F46FF] group-hover:to-[#7C3AED] group-hover:border-transparent transition-all duration-300">
                <Icon className="w-6 h-6 text-[#8FE9F5]" />
              </div>
              <div>
                <div className="text-white font-semibold text-sm mb-1.5" style={{ fontFamily: "Poppins,sans-serif" }}>{title}</div>
                <div className="text-white/50 text-sm leading-relaxed" style={{ fontFamily: "Inter,sans-serif" }}>{desc}</div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── Services ─────────────────────────────────────────────────────────────── */

const SVCS = [
  { Icon: TrendingUp, title: "Digital Marketing",     items: ["Social Media Marketing","Meta Ads","Google Ads","Performance Marketing","Marketing Strategy","Lead Generation"],         grad: "from-[#4F46FF] to-[#6366f1]" },
  { Icon: Palette,    title: "Graphic Designing",     items: ["Brand Identity","Logo Design","Social Media Posts","Banner Design","Business Cards","Marketing Creatives"],           grad: "from-[#7C3AED] to-[#9333ea]" },
  { Icon: Search,     title: "SEO Services",          items: ["On Page SEO","Off Page SEO","Technical SEO","Local SEO","Keyword Research","SEO Audits"],                             grad: "from-[#8FE9F5] to-[#4F46FF]" },
  { Icon: Instagram,  title: "Social Media",          items: ["Content Planning","Content Calendar","Community Management","Reels Strategy","Instagram Growth","LinkedIn Marketing"], grad: "from-[#4F46FF] to-[#7C3AED]" },
  { Icon: Globe,      title: "Website Design",        items: ["Landing Pages","Business Websites","Portfolio Sites","Responsive Design","UI/UX","CMS Integration"],                  grad: "from-[#7C3AED] to-[#4F46FF]" },
  { Icon: Layers,     title: "Branding",              items: ["Brand Strategy","Visual Identity","Brand Guidelines","Creative Direction","Brand Audit","Positioning"],                grad: "from-[#8FE9F5] to-[#7C3AED]" },
  { Icon: Users,      title: "User Research",         items: ["Research Methodology","Survey Design","User Interviews","Usability Testing","Customer Journey","Academic Research"],    grad: "from-[#4F46FF] to-[#8FE9F5]" },
  { Icon: Database,   title: "Statistical Analysis",  items: ["SPSS","R Programming","Data Visualization","Research Reporting","Analytics","Dashboard Creation"],                    grad: "from-[#7C3AED] to-[#8FE9F5]" },
];

function Services() {
  return (
    <section id="services" className="relative py-24 bg-[#0F172A] overflow-hidden">
      <div className="absolute top-0 left-0 w-96 h-96 bg-[#7C3AED]/10 rounded-full blur-[130px] pointer-events-none" />
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-14">
          <Badge>What We Offer</Badge>
          <H2 hi="Services">Our</H2>
          <p className="text-white/50 mt-4 max-w-xl mx-auto text-sm" style={{ fontFamily: "Inter,sans-serif" }}>A complete suite of digital marketing, design, research, and analytics services under one roof.</p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
          {SVCS.map(({ Icon, title, items, grad }) => (
            <div key={title} className="group rounded-2xl border border-white/10 bg-white/[0.03] backdrop-blur-md p-6 hover:border-[#8FE9F5]/25 hover:shadow-[0_0_36px_rgba(79,70,255,0.12)] hover:-translate-y-1 transition-all duration-300 cursor-default">
              <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${grad} flex items-center justify-center mb-5 shadow-md group-hover:scale-110 transition-transform duration-300`}><Icon className="w-6 h-6 text-white" /></div>
              <h3 className="text-white font-semibold text-[15px] mb-4" style={{ fontFamily: "Poppins,sans-serif" }}>{title}</h3>
              <ul className="space-y-2">
                {items.map((it) => (
                  <li key={it} className="flex items-center gap-2 text-white/50 text-xs" style={{ fontFamily: "Inter,sans-serif" }}>
                    <span className="w-1 h-1 rounded-full bg-[#8FE9F5] flex-shrink-0" />{it}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── Process ──────────────────────────────────────────────────────────────── */

const STEPS = [
  { n: "01", label: "Discovery",       desc: "We learn your brand, goals, target audience, and competitive landscape." },
  { n: "02", label: "Research",        desc: "Market analysis, competitor audit, keyword research, and user insights." },
  { n: "03", label: "Strategy",        desc: "A custom roadmap built around your specific objectives and KPIs." },
  { n: "04", label: "Creative Design", desc: "Visuals and content crafted to convert, engage, and inspire action." },
  { n: "05", label: "Campaign Launch", desc: "Precision execution across all selected channels simultaneously." },
  { n: "06", label: "Optimization",    desc: "Continuous A/B testing, audience refinement, and performance tuning." },
  { n: "07", label: "Growth",          desc: "Scaling what works, measuring every outcome, and expanding reach." },
];

function Process() {
  return (
    <section className="relative py-24 bg-[#081C3A] overflow-hidden">
      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-96 h-96 bg-[#4F46FF]/10 rounded-full blur-[130px] pointer-events-none" />
      <div className="max-w-5xl mx-auto px-6">
        <div className="text-center mb-14"><Badge>How We Work</Badge><H2 hi="Process">Our</H2></div>
        <div className="relative">
          <div className="absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-[#4F46FF] via-[#7C3AED]/60 to-transparent hidden sm:block" />
          <div className="space-y-8">
            {STEPS.map(({ n, label, desc }, i) => (
              <div key={n} className={`relative flex items-start gap-6 md:gap-0 ${i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"}`}>
                <div className="md:w-1/2 md:px-10">
                  <Card glow className={`max-w-sm p-5 hover:-translate-y-1 transition-transform duration-300 cursor-default ${i % 2 === 0 ? "md:ml-auto" : ""}`}>
                    <div className="text-[#8FE9F5]/40 text-xs font-mono mb-1.5">{n}</div>
                    <div className="text-white font-semibold text-base mb-2" style={{ fontFamily: "Poppins,sans-serif" }}>{label}</div>
                    <div className="text-white/50 text-sm leading-relaxed" style={{ fontFamily: "Inter,sans-serif" }}>{desc}</div>
                  </Card>
                </div>
                <div className="absolute left-[calc(50%-8px)] w-4 h-4 rounded-full bg-gradient-to-br from-[#4F46FF] to-[#7C3AED] border-2 border-[#081C3A] shadow-[0_0_14px_rgba(79,70,255,0.8)] hidden sm:block top-5" />
                <div className="md:w-1/2" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── Portfolio ────────────────────────────────────────────────────────────── */

const ITEMS = [
  { title: "E-Commerce Brand Launch",  cat: "Branding",     grad: "from-[#4F46FF] to-[#7C3AED]", stat: "+350% Reach" },
  { title: "Meta Ads Campaign",        cat: "Marketing",    grad: "from-[#7C3AED] to-[#8FE9F5]", stat: "5X ROI" },
  { title: "Restaurant Social Media",  cat: "Social Media", grad: "from-[#8FE9F5] to-[#4F46FF]", stat: "+220% Leads" },
  { title: "SaaS Landing Page",        cat: "Web Design",   grad: "from-[#4F46FF] to-[#8FE9F5]", stat: "180% CTR" },
  { title: "Academic User Research",   cat: "Research",     grad: "from-[#7C3AED] to-[#4F46FF]", stat: "48-pg Report" },
  { title: "Fashion Brand Identity",   cat: "Branding",     grad: "from-[#8FE9F5] to-[#7C3AED]", stat: "Full System" },
  { title: "Google Ads Scale-Up",      cat: "Marketing",    grad: "from-[#4F46FF] to-[#6366f1]", stat: "3.2X ROAS" },
  { title: "Instagram Growth Plan",    cat: "Social Media", grad: "from-[#7C3AED] to-[#9333ea]", stat: "+40K Followers" },
];
const CATS = ["All","Branding","Marketing","Social Media","Web Design","Research"];

function Portfolio() {
  const [active, setActive] = useState("All");
  const list = active === "All" ? ITEMS : ITEMS.filter((p) => p.cat === active);
  return (
    <section id="portfolio" className="relative py-24 bg-[#0F172A] overflow-hidden">
      <div className="absolute left-0 bottom-0 w-80 h-80 bg-[#7C3AED]/10 rounded-full blur-[110px] pointer-events-none" />
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-12"><Badge>Our Work</Badge><H2 hi="Portfolio">Featured</H2></div>
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {CATS.map((c) => (
            <button key={c} onClick={() => setActive(c)}
              className={`px-5 py-2 rounded-full text-sm transition-all duration-200 ${active === c ? "bg-gradient-to-r from-[#4F46FF] to-[#7C3AED] text-white shadow-[0_0_20px_rgba(79,70,255,0.4)]" : "border border-white/10 text-white/55 hover:border-[#8FE9F5]/30 hover:text-white"}`}
              style={{ fontFamily: "Poppins,sans-serif" }}>{c}</button>
          ))}
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {list.map(({ title, cat, grad, stat }) => (
            <div key={title} className="group relative rounded-2xl overflow-hidden border border-white/10 hover:border-[#8FE9F5]/30 hover:-translate-y-1 transition-all duration-300 cursor-pointer aspect-square">
              <div className={`absolute inset-0 bg-gradient-to-br ${grad} opacity-15 group-hover:opacity-35 transition-opacity duration-300`} />
              <div className="absolute inset-0 bg-[#0F172A]/65 group-hover:bg-[#0F172A]/30 transition-all duration-300" />
              <div className="absolute inset-0 opacity-[0.05]" style={{ backgroundImage: "linear-gradient(rgba(143,233,245,1) 1px,transparent 1px),linear-gradient(90deg,rgba(143,233,245,1) 1px,transparent 1px)", backgroundSize: "24px 24px" }} />
              <div className="absolute inset-0 flex flex-col justify-between p-5">
                <span className="text-[#8FE9F5] text-[10px] tracking-[0.15em] uppercase" style={{ fontFamily: "Poppins,sans-serif" }}>{cat}</span>
                <div>
                  <div className="text-[#8FE9F5] text-xl font-black mb-1" style={{ fontFamily: "Poppins,sans-serif" }}>{stat}</div>
                  <div className="text-white font-semibold text-sm" style={{ fontFamily: "Poppins,sans-serif" }}>{title}</div>
                  <div className="mt-3 flex items-center gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <ExternalLink className="w-3.5 h-3.5 text-[#8FE9F5]" />
                    <span className="text-[#8FE9F5] text-xs" style={{ fontFamily: "Inter,sans-serif" }}>View Case Study</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── Case Studies ─────────────────────────────────────────────────────────── */

function CaseStudies() {
  const cases = [
    { client: "E-Commerce Brand", tag: "from-[#4F46FF] to-[#7C3AED]", challenge: "Low online visibility and poor social media engagement despite a quality product line.", solution: "Full-funnel Meta Ads strategy combined with influencer partnerships and complete content overhaul.", stats: [{ v: "350%", l: "Reach" }, { v: "220%", l: "More Leads" }, { v: "5X", l: "ROI" }, { v: "180%", l: "Engagement" }] },
    { client: "B2B SaaS Startup",  tag: "from-[#7C3AED] to-[#8FE9F5]", challenge: "Struggling to convert website visitors despite decent traffic from Google Ads campaigns.", solution: "Landing page CRO, retargeting setup, and audience segmentation with custom creatives.", stats: [{ v: "3.2X", l: "ROAS" }, { v: "65%", l: "Lower CPA" }, { v: "4X", l: "Conversions" }, { v: "40%", l: "Bounce Drop" }] },
  ];
  return (
    <section className="relative py-24 bg-[#081C3A] overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[#4F46FF]/8 rounded-full blur-[150px] pointer-events-none" />
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-14"><Badge>Success Stories</Badge><H2 hi="Studies">Case</H2></div>
        <div className="grid lg:grid-cols-2 gap-6">
          {cases.map(({ client, tag, challenge, solution, stats }) => (
            <Card key={client} glow className="p-7 hover:-translate-y-1 transition-transform duration-300">
              <span className={`inline-flex px-3 py-1 rounded-full bg-gradient-to-r ${tag} text-white text-xs font-semibold mb-5`} style={{ fontFamily: "Poppins,sans-serif" }}>{client}</span>
              <div className="space-y-4 mb-6">
                {[{ label: "Challenge", text: challenge }, { label: "Solution", text: solution }].map(({ label, text }) => (
                  <div key={label}>
                    <div className="text-[#8FE9F5] text-[10px] font-semibold uppercase tracking-[0.14em] mb-1" style={{ fontFamily: "Poppins,sans-serif" }}>{label}</div>
                    <div className="text-white/55 text-sm leading-relaxed" style={{ fontFamily: "Inter,sans-serif" }}>{text}</div>
                  </div>
                ))}
              </div>
              <div className="grid grid-cols-4 gap-3">
                {stats.map(({ v, l }) => (
                  <div key={l} className="text-center rounded-xl bg-white/5 border border-white/10 p-3">
                    <div className="text-white font-bold text-lg" style={{ fontFamily: "Poppins,sans-serif" }}>{v}</div>
                    <div className="text-white/40 text-[10px] mt-0.5" style={{ fontFamily: "Inter,sans-serif" }}>{l}</div>
                  </div>
                ))}
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── Testimonials ─────────────────────────────────────────────────────────── */

const REVIEWS = [
  { name: "Sara Ahmed",    co: "Fashion Brand, Karachi",  init: "SA", text: "UZ Ansari's Marketing completely transformed our Instagram presence. Within 3 months, our followers grew by 40K and online sales doubled. Creative, data-driven, and truly dedicated." },
  { name: "Bilal Khan",    co: "SaaS Startup, Lahore",    init: "BK", text: "Their Meta Ads expertise is unmatched. They brought our CPA down by 65% while tripling conversions. Professional, transparent, and result-oriented every step of the way." },
  { name: "Dr. Fatima Malik", co: "Research Institute",  init: "FM", text: "The user research and statistical analysis support was outstanding. They helped us structure a complex academic study — the data visualization and final report were world-class." },
  { name: "Usman Tariq",   co: "E-Commerce Store",        init: "UT", text: "From branding to Google Ads to SEO — they handled everything end to end. 350% reach increase in under 6 months. A true long-term growth partner for any ambitious brand." },
];

function Testimonials() {
  const [cur, setCur] = useState(0);
  const t = REVIEWS[cur];
  return (
    <section className="relative py-24 bg-[#0F172A] overflow-hidden">
      <div className="absolute right-0 top-0 w-96 h-96 bg-[#7C3AED]/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="max-w-3xl mx-auto px-6">
        <div className="text-center mb-14"><Badge>Client Reviews</Badge><H2 hi="Say">What Clients</H2></div>
        <Card className="p-10 text-center">
          <div className="flex justify-center gap-1 mb-7">{Array(5).fill(0).map((_, i) => <Star key={i} className="w-5 h-5 fill-[#8FE9F5] text-[#8FE9F5]" />)}</div>
          <blockquote className="text-white/75 text-lg leading-relaxed mb-8 italic max-w-2xl mx-auto" style={{ fontFamily: "Inter,sans-serif" }}>"{t.text}"</blockquote>
          <div className="flex items-center justify-center gap-3">
            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#4F46FF] to-[#7C3AED] flex items-center justify-center text-white font-bold text-sm" style={{ fontFamily: "Poppins,sans-serif" }}>{t.init}</div>
            <div className="text-left">
              <div className="text-white font-semibold text-sm" style={{ fontFamily: "Poppins,sans-serif" }}>{t.name}</div>
              <div className="text-[#8FE9F5] text-xs" style={{ fontFamily: "Inter,sans-serif" }}>{t.co}</div>
            </div>
          </div>
        </Card>
        <div className="flex items-center justify-center gap-4 mt-7">
          <button onClick={() => setCur((c) => (c - 1 + REVIEWS.length) % REVIEWS.length)} className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-white/50 hover:border-[#8FE9F5]/40 hover:text-[#8FE9F5] transition-all"><ChevronLeft className="w-5 h-5" /></button>
          <div className="flex gap-2">{REVIEWS.map((_, i) => <button key={i} onClick={() => setCur(i)} className={`rounded-full transition-all duration-200 ${i === cur ? "w-6 h-2 bg-[#4F46FF]" : "w-2 h-2 bg-white/20"}`} />)}</div>
          <button onClick={() => setCur((c) => (c + 1) % REVIEWS.length)} className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-white/50 hover:border-[#8FE9F5]/40 hover:text-[#8FE9F5] transition-all"><ChevronRight className="w-5 h-5" /></button>
        </div>
      </div>
    </section>
  );
}

/* ── Courses ──────────────────────────────────────────────────────────────── */

function Courses() {
  const groups = [
    { Icon: TrendingUp, title: "Digital Marketing",       grad: "from-[#4F46FF] to-[#6366f1]", list: ["Social Media Marketing","Meta Ads (Facebook & Instagram)","Google Ads","SEO (Search Engine Optimization)","Content Writing","Graphic Designing","Canva Designing","Video Editing","Freelancing & Personal Branding"] },
    { Icon: BookOpen,   title: "Research & Academic Skills", grad: "from-[#7C3AED] to-[#9333ea]", list: ["Research Methodology","Academic Writing","Thesis Writing","Report & Proposal Writing","Data Analysis","Research Data Analysis and Dashboard Automation"] },
    { Icon: PieChart,   title: "Statistical Tools",       grad: "from-[#8FE9F5] to-[#4F46FF]", list: ["SPSS","R Programming","Data Visualization & Reporting"] },
  ];
  return (
    <section id="courses" className="relative py-24 bg-[#081C3A] overflow-hidden">
      <div className="absolute top-0 right-1/3 w-96 h-96 bg-[#4F46FF]/10 rounded-full blur-[130px] pointer-events-none" />
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-12">
          <Badge>Learn With Us</Badge>
          <h2 className="text-4xl md:text-5xl font-extrabold text-white leading-tight" style={{ fontFamily: "Poppins,sans-serif" }}>
            Learn Digital Skills That{" "}
            <span className="bg-gradient-to-r from-[#8FE9F5] to-[#4F46FF] bg-clip-text text-transparent">Create Real Opportunities</span>
          </h2>
          <p className="text-white/50 mt-4 max-w-xl mx-auto text-sm" style={{ fontFamily: "Inter,sans-serif" }}>Industry-relevant skills with practical, hands-on learning for career growth and freelancing success.</p>
        </div>
        <div className="grid md:grid-cols-3 gap-6 mb-10">
          {groups.map(({ Icon, title, grad, list }) => (
            <Card key={title} glow className="p-6 group cursor-default">
              <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${grad} flex items-center justify-center mb-5 shadow-md group-hover:scale-110 transition-transform duration-300`}><Icon className="w-6 h-6 text-white" /></div>
              <h3 className="text-white font-semibold text-base mb-4" style={{ fontFamily: "Poppins,sans-serif" }}>{title}</h3>
              <ul className="space-y-2">
                {list.map((c) => (
                  <li key={c} className="flex items-center gap-2 text-white/55 text-xs" style={{ fontFamily: "Inter,sans-serif" }}><Check className="w-3.5 h-3.5 text-[#8FE9F5] flex-shrink-0" />{c}</li>
                ))}
              </ul>
            </Card>
          ))}
        </div>
        <div className="rounded-2xl border border-[#4F46FF]/25 bg-gradient-to-r from-[#4F46FF]/15 to-[#7C3AED]/15 backdrop-blur-md p-8 md:p-10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <div className="text-white font-bold text-lg mb-3" style={{ fontFamily: "Poppins,sans-serif" }}>Why Register With Us?</div>
            <div className="flex flex-wrap gap-2">
              {["Industry Relevant Skills","Practical Learning","Career Growth","Research Support","Freelancing Opportunities"].map((b) => (
                <span key={b} className="px-3 py-1 rounded-full border border-[#8FE9F5]/25 text-[#8FE9F5] text-xs" style={{ fontFamily: "Inter,sans-serif" }}>{b}</span>
              ))}
            </div>
          </div>
          <Btn onClick={() => scrollTo("#contact")}>Register Now <ArrowRight className="w-4 h-4" /></Btn>
        </div>
      </div>
    </section>
  );
}

/* ── Pricing ──────────────────────────────────────────────────────────────── */

const PLANS = [
  { name: "Starter", price: "PKR 30,000", per: "/mo", desc: "Perfect for small businesses getting started.", features: ["Social Media (1 Platform)","10 Posts/Month","Basic SEO Audit","Monthly Report","Email Support"], cta: "Get Started", hot: false },
  { name: "Growth",  price: "PKR 45,000", per: "/mo", desc: "Our most popular package for scaling brands.",  features: ["Social Media (3 Platforms)","30 Posts/Month","Meta Ads Management","Full SEO Package","Weekly Reports","Priority Support","Brand Identity Kit"], cta: "Choose Growth", hot: true },
  { name: "Premium", price: "PKR 60,000", per: "/mo", desc: "Full-service marketing for ambitious brands.",   features: ["All Platforms","Unlimited Posts","Meta + Google Ads","Complete SEO","Website Design","User Research","Dedicated Manager"], cta: "Go Premium", hot: false },
];

function Pricing() {
  return (
    <section id="pricing" className="relative py-24 bg-[#0F172A] overflow-hidden">
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-64 bg-[#7C3AED]/10 rounded-full blur-[130px] pointer-events-none" />
      <div className="max-w-5xl mx-auto px-6">
        <div className="text-center mb-14">
          <Badge>Pricing</Badge><H2 hi="Plans">Transparent</H2>
          <p className="text-white/50 mt-4 text-sm" style={{ fontFamily: "Inter,sans-serif" }}>No hidden fees. Custom packages available on request.</p>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {PLANS.map(({ name, price, per, desc, features, cta, hot }) => (
            <div key={name} className={`relative rounded-2xl border backdrop-blur-md p-7 transition-all duration-300 hover:-translate-y-1 ${hot ? "border-[#4F46FF]/50 bg-gradient-to-b from-[#4F46FF]/15 to-[#7C3AED]/8 shadow-[0_0_60px_rgba(79,70,255,0.2)]" : "border-white/10 bg-white/[0.03]"}`}>
              {hot && <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-gradient-to-r from-[#4F46FF] to-[#7C3AED] text-white text-xs font-semibold whitespace-nowrap" style={{ fontFamily: "Poppins,sans-serif" }}>Most Popular</div>}
              <div className="mb-6">
                <div className="text-white font-bold text-xl mb-1" style={{ fontFamily: "Poppins,sans-serif" }}>{name}</div>
                <div className="text-white/45 text-sm mb-4" style={{ fontFamily: "Inter,sans-serif" }}>{desc}</div>
                <div className="flex items-baseline gap-1">
                  <span className="text-2xl font-black text-white" style={{ fontFamily: "Poppins,sans-serif" }}>{price}</span>
                  <span className="text-white/35 text-sm">{per}</span>
                </div>
              </div>
              <ul className="space-y-3 mb-8">
                {features.map((f) => (
                  <li key={f} className="flex items-center gap-2.5 text-sm text-white/65" style={{ fontFamily: "Inter,sans-serif" }}>
                    <div className={`w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 ${hot ? "bg-[#4F46FF]/30" : "bg-white/5"}`}><Check className="w-3 h-3 text-[#8FE9F5]" /></div>
                    {f}
                  </li>
                ))}
              </ul>
              <Btn outline={!hot} className="w-full justify-center" onClick={() => scrollTo("#contact")}>{cta}</Btn>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── FAQ ──────────────────────────────────────────────────────────────────── */

const FAQS = [
  { q: "How long does it take to see results from digital marketing?", a: "Most clients see measurable improvements within 30–60 days for paid ads, and 3–6 months for organic SEO. Results vary based on industry, competition, and campaign goals." },
  { q: "Do you offer custom packages?",                                 a: "Yes! We create tailored packages based on your specific needs, budget, and goals. Contact us for a free consultation and custom quote." },
  { q: "What platforms do you run Meta Ads on?",                       a: "We run ads on Facebook, Instagram, WhatsApp, and Messenger through Meta Ads Manager, with full audience targeting, creative testing, and optimization." },
  { q: "Can you help with academic or thesis research?",               a: "Absolutely. We provide comprehensive research support including methodology design, survey creation, SPSS/R analysis, and final report writing." },
  { q: "How do I get started?",                                        a: "Simply book a free 30-minute consultation via WhatsApp or our contact form. We'll discuss your goals and recommend the best approach for your brand." },
  { q: "Do you sign NDAs or confidentiality agreements?",              a: "Yes, we sign NDAs upon request. Client confidentiality and data security are our top priorities in every engagement." },
];

function FAQ() {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <section className="relative py-24 bg-[#081C3A] overflow-hidden">
      <div className="absolute top-0 left-0 w-72 h-72 bg-[#4F46FF]/10 rounded-full blur-[100px] pointer-events-none" />
      <div className="max-w-3xl mx-auto px-6">
        <div className="text-center mb-14"><Badge>FAQ</Badge><H2 hi="Questions">Frequently Asked</H2></div>
        <div className="space-y-3">
          {FAQS.map(({ q, a }, i) => (
            <div key={i} className={`rounded-2xl border backdrop-blur-md overflow-hidden transition-all duration-300 ${open === i ? "border-[#4F46FF]/40 bg-[#4F46FF]/5" : "border-white/10 bg-white/[0.03]"}`}>
              <button className="w-full flex items-center justify-between px-6 py-5 text-left gap-4" onClick={() => setOpen(open === i ? null : i)}>
                <span className="text-white font-medium text-sm" style={{ fontFamily: "Poppins,sans-serif" }}>{q}</span>
                <div className={`w-7 h-7 rounded-full border flex items-center justify-center flex-shrink-0 transition-all duration-300 ${open === i ? "border-[#4F46FF] bg-[#4F46FF]/20 rotate-45" : "border-white/20"}`}><Plus className="w-3.5 h-3.5 text-[#8FE9F5]" /></div>
              </button>
              {open === i && <div className="px-6 pb-5 text-white/55 text-sm leading-relaxed" style={{ fontFamily: "Inter,sans-serif" }}>{a}</div>}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── Contact ──────────────────────────────────────────────────────────────── */

function Contact() {
  const [form, setForm] = useState({ name: "", email: "", service: "", message: "" });
  const [sent, setSent] = useState(false);
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
    setForm({ name: "", email: "", service: "", message: "" });
    setTimeout(() => setSent(false), 4000);
  };
  return (
    <section id="contact" className="relative py-24 bg-[#0F172A] overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-96 bg-[#4F46FF]/8 rounded-full blur-[160px] pointer-events-none" />
      <div className="max-w-7xl mx-auto px-6">
        <div className="rounded-3xl border border-[#4F46FF]/25 bg-gradient-to-br from-[#4F46FF]/15 via-[#7C3AED]/10 to-transparent backdrop-blur-md p-10 md:p-16 text-center mb-14">
          <Badge>Get In Touch</Badge>
          <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-4" style={{ fontFamily: "Poppins,sans-serif" }}>
            {"Let's Build Something"}{" "}
            <span className="bg-gradient-to-r from-[#8FE9F5] to-[#4F46FF] bg-clip-text text-transparent">Amazing</span>{" "}Together
          </h2>
          <p className="text-white/50 max-w-xl mx-auto text-sm" style={{ fontFamily: "Inter,sans-serif" }}>Ready to take your brand to the next level? Book a free 30-minute strategy call today.</p>
        </div>
        <div className="grid lg:grid-cols-2 gap-10">
          <Card className="p-7">
            <h3 className="text-white font-semibold text-lg mb-6" style={{ fontFamily: "Poppins,sans-serif" }}>Send a Message</h3>
            {sent ? (
              <div className="flex flex-col items-center justify-center py-14 gap-4">
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#4F46FF] to-[#7C3AED] flex items-center justify-center shadow-[0_0_30px_rgba(79,70,255,0.5)]"><Check className="w-8 h-8 text-white" /></div>
                <div className="text-white font-semibold text-lg" style={{ fontFamily: "Poppins,sans-serif" }}>Message Sent!</div>
                <div className="text-white/50 text-sm" style={{ fontFamily: "Inter,sans-serif" }}>{"We'll get back to you within 24 hours."}</div>
              </div>
            ) : (
              <form onSubmit={submit} className="space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  {[{ label: "Your Name", type: "text", ph: "John Doe", k: "name" as const }, { label: "Email Address", type: "email", ph: "john@example.com", k: "email" as const }].map(({ label, type, ph, k }) => (
                    <div key={k}>
                      <label className="text-white/50 text-xs mb-1.5 block" style={{ fontFamily: "Inter,sans-serif" }}>{label}</label>
                      <input type={type} required value={form[k]} onChange={(e) => setForm({ ...form, [k]: e.target.value })}
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm placeholder-white/25 focus:outline-none focus:border-[#4F46FF]/50 transition-colors"
                        style={{ fontFamily: "Inter,sans-serif" }} placeholder={ph} />
                    </div>
                  ))}
                </div>
                <div>
                  <label className="text-white/50 text-xs mb-1.5 block" style={{ fontFamily: "Inter,sans-serif" }}>Service Interested In</label>
                  <select value={form.service} onChange={(e) => setForm({ ...form, service: e.target.value })}
                    className="w-full bg-[#0F172A] border border-white/10 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-[#4F46FF]/50 transition-colors"
                    style={{ fontFamily: "Inter,sans-serif" }}>
                    <option value="">Select a service</option>
                    {SVCS.map((s) => <option key={s.title} value={s.title}>{s.title}</option>)}
                  </select>
                </div>
                <div>
                  <label className="text-white/50 text-xs mb-1.5 block" style={{ fontFamily: "Inter,sans-serif" }}>Message</label>
                  <textarea required rows={4} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm placeholder-white/25 focus:outline-none focus:border-[#4F46FF]/50 transition-colors resize-none"
                    style={{ fontFamily: "Inter,sans-serif" }} placeholder="Tell us about your project..." />
                </div>
                <Btn className="w-full justify-center">Send Message <ArrowRight className="w-4 h-4" /></Btn>
              </form>
            )}
          </Card>
          <div className="space-y-4">
            {[
              { Icon: MessageCircle, label: "WhatsApp", val: "+92 325 2144244",              href: "https://wa.me/923252144244",               grad: "from-green-500/20 to-green-500/5" },
              { Icon: Mail,          label: "Email",    val: "uzansarismarketing@gmail.com", href: "mailto:uzansarismarketing@gmail.com",       grad: "from-[#4F46FF]/20 to-[#4F46FF]/5" },
              { Icon: Phone,         label: "Phone",    val: "+92 325 2144244",              href: "tel:+923252144244",                         grad: "from-[#7C3AED]/20 to-[#7C3AED]/5" },
              { Icon: MapPin,        label: "Office",   val: "Karachi, Pakistan",            href: "#",                                         grad: "from-[#8FE9F5]/15 to-[#8FE9F5]/5" },
            ].map(({ Icon, label, val, href, grad }) => (
              <a key={label} href={href} className={`flex items-center gap-4 p-5 rounded-2xl border border-white/10 bg-gradient-to-r ${grad} hover:border-[#8FE9F5]/20 transition-all duration-200 group`}>
                <div className="w-12 h-12 rounded-xl bg-white/8 flex items-center justify-center flex-shrink-0 group-hover:bg-white/12 transition-colors"><Icon className="w-6 h-6 text-[#8FE9F5]" /></div>
                <div>
                  <div className="text-white/45 text-xs mb-0.5" style={{ fontFamily: "Inter,sans-serif" }}>{label}</div>
                  <div className="text-white font-medium text-sm" style={{ fontFamily: "Poppins,sans-serif" }}>{val}</div>
                </div>
                <ExternalLink className="w-4 h-4 text-white/15 ml-auto group-hover:text-[#8FE9F5] transition-colors" />
              </a>
            ))}
            <div className="pt-3">
              <div className="text-white/35 text-[10px] uppercase tracking-[0.2em] mb-3" style={{ fontFamily: "Poppins,sans-serif" }}>Follow Us</div>
              <div className="flex gap-2">
                {[Instagram, Facebook, Linkedin, Youtube, Twitter].map((Icon, i) => (
                  <a key={i} href="#" className="w-10 h-10 rounded-xl border border-white/10 flex items-center justify-center text-white/40 hover:border-[#8FE9F5]/35 hover:text-[#8FE9F5] hover:bg-[#8FE9F5]/5 transition-all duration-200"><Icon className="w-5 h-5" /></a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── Footer ───────────────────────────────────────────────────────────────── */

function Footer() {
  return (
    <footer className="relative bg-[#050e1f] border-t border-white/5 overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-24 bg-[#4F46FF]/10 blur-[80px] pointer-events-none" />
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-10 mb-12">
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <img src={logoImg} alt="UZ Ansari" className="w-11 h-11 rounded-xl object-cover" />
              <div>
                <div className="text-white font-bold text-sm" style={{ fontFamily: "Poppins,sans-serif" }}>UZ ANSARI'S</div>
                <div className="text-[#8FE9F5] text-[10px] tracking-[0.2em]" style={{ fontFamily: "Poppins,sans-serif" }}>MARKETING</div>
              </div>
            </div>
            <p className="text-white/35 text-sm leading-relaxed mb-6 max-w-xs" style={{ fontFamily: "Inter,sans-serif" }}>
              A full-service digital marketing agency helping brands grow through smart strategies, creative content, and result-driven campaigns.
            </p>
            <div className="flex gap-2">
              <input type="email" placeholder="Your email address" className="flex-1 bg-white/5 border border-white/10 rounded-xl px-3 py-2.5 text-white text-xs placeholder-white/25 focus:outline-none focus:border-[#4F46FF]/40" style={{ fontFamily: "Inter,sans-serif" }} />
              <button className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#4F46FF] to-[#7C3AED] text-white text-xs font-semibold hover:opacity-90 transition-opacity" style={{ fontFamily: "Poppins,sans-serif" }}>Subscribe</button>
            </div>
          </div>
          {[
            { title: "Services", links: ["Digital Marketing","Graphic Designing","SEO Services","Social Media","Website Design","Branding","User Research"] },
            { title: "Courses",  links: ["Digital Marketing","Research & Academic","Statistical Tools","Freelancing"] },
            { title: "Company",  links: ["About Us","Portfolio","Case Studies","Testimonials","Pricing","Contact"] },
          ].map(({ title, links }) => (
            <div key={title}>
              <div className="text-white font-semibold text-sm mb-4" style={{ fontFamily: "Poppins,sans-serif" }}>{title}</div>
              <ul className="space-y-2.5">{links.map((l) => <li key={l}><button className="text-white/35 text-sm hover:text-[#8FE9F5] transition-colors" style={{ fontFamily: "Inter,sans-serif" }}>{l}</button></li>)}</ul>
            </div>
          ))}
        </div>
        <div className="border-t border-white/5 pt-7 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="text-white/30 text-xs" style={{ fontFamily: "Inter,sans-serif" }}>© 2024 UZ {"Ansari's"} Marketing. All rights reserved.</div>
          <div className="flex gap-2">{[Instagram, Facebook, Linkedin, Youtube, Twitter].map((Icon, i) => <a key={i} href="#" className="w-8 h-8 rounded-lg border border-white/10 flex items-center justify-center text-white/30 hover:border-[#8FE9F5]/30 hover:text-[#8FE9F5] transition-all"><Icon className="w-4 h-4" /></a>)}</div>
        </div>
      </div>
    </footer>
  );
}

/* ── App ──────────────────────────────────────────────────────────────────── */

export default function App() {
  return (
    <div className="min-h-screen bg-[#081C3A]">
      <Nav />
      <Hero />
      <About />
      <WhyUs />
      <Services />
      <Process />
      <Portfolio />
      <CaseStudies />
      <Testimonials />
      <Courses />
      <Pricing />
      <FAQ />
      <Contact />
      <Footer />
    </div>
  );
}
