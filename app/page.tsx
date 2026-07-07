import Image from "next/image";
import CounterAnimation from "@/components/CounterAnimation";
import TitleRotator from "@/components/TitleRotator";
import ContactForm from "@/components/ContactForm";
import { supabase } from "@/lib/supabase";

const DEFAULT_PORTFOLIO = {
  navbar: {
    logo: "HR Portfolio",
    resumeText: "Resume",
    hireMeText: "Hire Me"
  },
  hero: {
    badgeText: "Available for new opportunities",
    titleLine1: "Bridging Talent",
    titleLine2: "Strategic Vision.",
    rotatorTitles: [
      "Talent Acquisition Specialist",
      "People Ops Strategist",
      "Culture Architect",
      "HR Executive"
    ],
    contactBtnText: "Contact Me",
    resumeBtnText: "Download Resume"
  },
  about: {
    subtitle: "Philosophy",
    title: "People-First, \nData-Driven Leadership",
    description: "I believe that the heart of every successful organization is its people. My mission is to build robust, inclusive cultures where talent doesn't just work—it thrives. With a focus on strategic scaling and operational excellence.",
    cards: [
      { icon: "diversity_3", title: "Inclusivity", desc: "Fostering diverse environments where every voice matters." },
      { icon: "trending_up", title: "Growth", desc: "Empowering employees through continuous learning pathways." }
    ]
  },
  stats: {
    counter1: { target: 8, label: "Years of Strategic \nHR Experience", suffix: "" },
    counter2: { target: 1200, label: "Employees \nSupported Globally", suffix: "+" },
    counter3: { target: 5000, label: "Interviews \nConducted", suffix: "+" },
    counter4: { target: 98, label: "Retention Rate \nImprovement", suffix: "%" }
  },
  expertise: {
    subtitle: "Service Pillars",
    title: "Core HR Expertise",
    pillars: [
      { icon: "person_search", title: "Talent Acquisition", desc: "Strategic sourcing and multi-channel recruitment for high-growth tech firms." },
      { icon: "settings_account_box", title: "HR Operations", desc: "Streamlining payroll, benefits, and policy implementation with tech-first solutions." },
      { icon: "groups", title: "Employee Relations", desc: "Nurturing a positive culture through mediation and engagement programs." },
      { icon: "gavel", title: "Compliance", desc: "Ensuring total adherence to labor laws and ethical workplace standards." }
    ]
  },
  metrics: {
    subtitle: "Metrics",
    title: "Data-Driven Performance",
    acceptanceRate: 92,
    timeToHire: 18
  },
  projects: {
    subtitle: "Case Studies",
    title: "Featured Strategic Initiatives",
    list: [
      {
        title: "HRMS Implementation",
        desc: "Revolutionized global payroll and employee lifecycle management for a workforce of 2,500 across 3 continents.",
        tags: ["Tech Scale", "HRMS"],
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuB7dBKp-XM_trCjcZEfniZWTDAsQkYuMOYktzopcKiGzAQfAhYOaKGbOsOqdesQtFtpWg-nDf16a6JkG3kqVatYjI3BzEndnQ3xpiomwnjaL0O6ZPzXGX3JrtWTj5q_5xbuml-PGPEmhLIzkB1lxzCGEG__HWQjVSd95Ju62VYzS5fDA6xLTS5ZoMMft3WRvig-2foNCidL-dVJS1QiRPZd6YJ5jHqXrJnEaBFxB8ds-Gqufk0qyzNqonBGHYsm8DhZzW_IYAGCdQ"
      },
      {
        title: "Campus Recruitment Drive",
        desc: "Onboarded 150+ high-potential freshers through a gamified assessment and pan-national university tour.",
        tags: ["Campus", "Pipeline"],
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAaLCxF9ebwKVcszdCQLWYw1PrPs7uC9YQBWEYs2CsdmM4OnOy0LuqsE7MI4FcFgekNCy_iJekAdvdS6BitGqrSbU_luqx3vLmpkDZYydNJtF8IlJl5JWOyUqURZdQw2SL1DrTavc_NRVjbgdU1-jZX5joSVqIwRv6RJPxab5MtbSpe1v4YKUrb23dB4yLS27WYcueDwSkVlEAs1O0ztDe-y2axAeInIGRnho73wIgapT5cY4DHhMahoqeoTvpizTO4BWliNiEi9w"
      }
    ]
  },
  experience: {
    subtitle: "The Journey",
    title: "Professional Experience",
    list: [
      { year: "2023 - Present", role: "Senior People Ops Lead", company: "NexGen Technologies", desc: "Spearheaded the scaling of the engineering team from 50 to 300 while maintaining a 95% culture-fit score." },
      { year: "2020 - 2023", role: "HR Generalist", company: "Skyline Solutions", desc: "Managed end-to-end HR processes including payroll, policy audits, and employee engagement surveys." }
    ]
  },
  skills: {
    softSkills: [
      { name: "Strategic Leadership", value: 95 },
      { name: "Conflict Resolution", value: 90 },
      { name: "Stakeholder Management", value: 88 },
      { name: "Team Development", value: 92 }
    ],
    techStack: [
      { icon: "data_object", name: "Workday", level: "Expert" },
      { icon: "psychology", name: "Lever", level: "Master" },
      { icon: "analytics", name: "BambooHR", level: "Expert" },
      { icon: "hub", name: "Greenhouse", level: "Advanced" }
    ]
  },
  testimonial: {
    quote: "A rare talent who understands both the nuance of human emotion and the cold hard reality of business scaling. Our hiring speed doubled without compromising quality.",
    author: "Sarah Jenkins",
    authorRole: "CEO, FutureTech Systems"
  },
  contact: {
    titleLine1: "Let's build your",
    titleLine2: "ideal culture.",
    description: "Scaling a startup or optimizing an enterprise? I'm ready to bring strategic HR excellence to your mission.",
    email: "hello@elitehrportfolio.com",
    phone: "+1 (555) 000-1122"
  },
  footer: {
    copyText: "© 2026 Elite HR Portfolio. All rights reserved."
  },
  resume: {
    url: ""
  }
};

async function getPortfolioConfig() {
  try {
    if (!process.env.NEXT_PUBLIC_SUPABASE_URL) {
      return DEFAULT_PORTFOLIO;
    }
    const { data, error } = await supabase
      .from("portfolio_config")
      .select("data")
      .eq("id", "default")
      .single();

    if (error || !data) return DEFAULT_PORTFOLIO;
    return { ...DEFAULT_PORTFOLIO, ...data.data };
  } catch (err) {
    console.error("Home fetch dynamic config error:", err);
    return DEFAULT_PORTFOLIO;
  }
}

export default async function Home() {
  const config = await getPortfolioConfig();
  const {
    hero = DEFAULT_PORTFOLIO.hero,
    about = DEFAULT_PORTFOLIO.about,
    stats = DEFAULT_PORTFOLIO.stats,
    expertise = DEFAULT_PORTFOLIO.expertise,
    metrics = DEFAULT_PORTFOLIO.metrics,
    projects = DEFAULT_PORTFOLIO.projects,
    experience = DEFAULT_PORTFOLIO.experience,
    skills = DEFAULT_PORTFOLIO.skills,
    testimonial = DEFAULT_PORTFOLIO.testimonial,
    contact = DEFAULT_PORTFOLIO.contact,
    resume = DEFAULT_PORTFOLIO.resume
  } = config;

  const resumeUrl = resume?.url || "";

  return (
    <>
      {/* Hero Section */}
      <section id="home" className="min-h-screen pt-40 pb-20 flex items-center">
        <div className="max-w-[1280px] mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          {/* Left Content */}
          <div className="lg:col-span-7 glass p-10 md:p-16 rounded-[32px]">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/5 text-primary border border-primary/15 text-xs font-bold mb-8 w-fit tracking-widest uppercase">
              <span className="w-2 h-2 rounded-full bg-secondary animate-pulse shadow-[0_0_10px_rgba(87,223,254,0.6)]" />
              {hero.badgeText}
            </div>

            <h1
              className="text-5xl md:text-7xl font-extrabold mb-6 leading-tight text-on-surface"
              style={{ fontFamily: "var(--font-headline)", letterSpacing: "-0.02em" }}
            >
              {hero.titleLine1} <br /> &amp;{" "}
              <span className="text-gradient">{hero.titleLine2}</span>
            </h1>

            <div className="h-10 mb-8">
              <TitleRotator titles={hero.rotatorTitles} />
            </div>

            <div className="flex flex-wrap gap-4">
              <a
                href="#contact"
                className="px-8 py-4 bg-gradient-primary text-on-primary rounded-xl font-bold flex items-center gap-2 hover:translate-y-[-2px] transition-all shadow-xl shadow-primary/15"
              >
                {hero.contactBtnText || "Contact Me"}{" "}
                <span className="material-symbols-outlined">arrow_forward</span>
              </a>
              {resumeUrl && (
                <a
                  href={resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-8 py-4 bg-surface-container border border-outline-variant/50 text-on-surface rounded-xl font-bold flex items-center gap-2 hover:bg-surface-container-high transition-all"
                >
                  <span className="material-symbols-outlined">download</span>{" "}
                  {hero.resumeBtnText || "Download Resume"}
                </a>
              )}
            </div>
          </div>

          {/* Right — Profile Image */}
          <div className="lg:col-span-5 relative">
            <div className="absolute -top-10 -left-10 glass px-4 py-2 rounded-full text-xs font-bold z-20 float-anim text-primary shadow-md">
              Recruitment
            </div>
            <div className="absolute top-1/2 -right-8 glass px-4 py-2 rounded-full text-xs font-bold z-20 float-anim-delay text-secondary shadow-md">
              Engagement
            </div>
            <div className="absolute -bottom-8 left-10 glass px-4 py-2 rounded-full text-xs font-bold z-20 float-anim text-tertiary shadow-md">
              Strategic HR
            </div>

            <div className="relative group">
              <div className="absolute -inset-4 bg-primary/10 rounded-[40px] blur-3xl opacity-50" />
              <div className="glass relative rounded-[32px] p-4 overflow-hidden shadow-2xl">
                <Image
                  src="/Gowtham_Photo.jpeg"
                  alt="HR Professional Profile"
                  width={500}
                  height={625}
                  className="w-full h-auto aspect-[4/5] object-cover rounded-[24px]"
                  priority
                />
                <div className="absolute bottom-10 left-10 right-10 glass p-6 rounded-2xl flex items-center justify-between">
                  <div>
                    <p className="text-[10px] uppercase tracking-widest text-primary font-bold mb-1">
                      Human Resources
                    </p>
                    <p
                      className="text-lg font-bold text-on-surface"
                      style={{ fontFamily: "var(--font-headline)" }}
                    >
                      Professional Lead
                    </p>
                  </div>
                  <div className="flex -space-x-3 flex-shrink-0">
                    <div className="w-10 h-10 rounded-full border-2 border-surface bg-primary/10 backdrop-blur-sm flex-shrink-0" />
                    <div className="w-10 h-10 rounded-full border-2 border-surface bg-primary/20 backdrop-blur-sm flex-shrink-0" />
                    <div className="w-10 h-10 rounded-full border-2 border-surface bg-gradient-primary text-on-primary flex items-center justify-center text-[10px] font-bold flex-shrink-0">
                      +500
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About & Stats */}
      <section id="about" className="py-[120px]">
        <div className="max-w-[1280px] mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            {/* Philosophy Card */}
            <div className="glass p-10 md:p-12 rounded-[32px]">
              <p className="text-xs font-bold text-primary uppercase tracking-[0.3em] mb-6">
                {about.subtitle}
              </p>
              <h2
                className="text-4xl font-bold mb-8 leading-tight text-on-surface whitespace-pre-line"
                style={{ fontFamily: "var(--font-headline)" }}
              >
                {about.title}
              </h2>
              <p className="text-lg text-on-surface-variant mb-10 leading-relaxed">
                {about.description}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {about.cards?.map((card: any, idx: number) => (
                  <div key={card.title} className="p-6 rounded-2xl glass-card glow-accent">
                    <span className={`material-symbols-outlined text-${idx === 0 ? "primary" : "secondary"} text-3xl mb-4`}>
                      {card.icon}
                    </span>
                    <h4
                      className="text-lg font-bold text-on-surface mb-2"
                      style={{ fontFamily: "var(--font-headline)" }}
                    >
                      {card.title}
                    </h4>
                    <p className="text-sm text-on-surface-variant">
                      {card.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 gap-6">
              <div className="p-10 rounded-[32px] glass flex flex-col justify-between aspect-square float-anim">
                <CounterAnimation
                  target={stats.counter1?.target || 0}
                  suffix={stats.counter1?.suffix || ""}
                  className="text-6xl font-bold text-primary"
                />
                <div
                  className="text-lg font-medium leading-tight text-on-surface-variant whitespace-pre-line"
                  style={{ fontFamily: "var(--font-headline)" }}
                >
                  {stats.counter1?.label}
                </div>
              </div>
              <div className="p-10 rounded-[32px] glass bg-primary/5 flex flex-col justify-between aspect-square mt-12 float-anim-delay">
                <CounterAnimation
                  target={stats.counter2?.target || 0}
                  suffix={stats.counter2?.suffix || "+"}
                  className="text-6xl font-bold text-primary"
                />
                <div
                  className="text-lg font-medium leading-tight text-primary whitespace-pre-line"
                  style={{ fontFamily: "var(--font-headline)" }}
                >
                  {stats.counter2?.label}
                </div>
              </div>
              <div className="p-10 rounded-[32px] glass bg-secondary/5 flex flex-col justify-between aspect-square -mt-12 float-anim">
                <CounterAnimation
                  target={stats.counter3?.target || 0}
                  suffix={stats.counter3?.suffix || "+"}
                  className="text-6xl font-bold text-secondary"
                />
                <div
                  className="text-lg font-medium leading-tight text-secondary whitespace-pre-line"
                  style={{ fontFamily: "var(--font-headline)" }}
                >
                  {stats.counter3?.label}
                </div>
              </div>
              <div className="p-10 rounded-[32px] glass flex flex-col justify-between aspect-square float-anim-delay">
                <CounterAnimation
                  target={stats.counter4?.target || 0}
                  suffix={stats.counter4?.suffix || "%"}
                  className="text-6xl font-bold text-tertiary"
                />
                <div
                  className="text-lg font-medium leading-tight text-on-surface-variant whitespace-pre-line"
                  style={{ fontFamily: "var(--font-headline)" }}
                >
                  {stats.counter4?.label}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Expertise Cards */}
      <section className="py-[120px]">
        <div className="max-w-[1280px] mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <p className="text-xs font-bold text-primary uppercase tracking-[0.3em] mb-4">
              {expertise.subtitle}
            </p>
            <h2
              className="text-4xl font-bold text-on-surface"
              style={{ fontFamily: "var(--font-headline)" }}
            >
              {expertise.title}
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {expertise.pillars?.map((card: any, idx: number) => {
              const colors = ["primary", "secondary", "tertiary", "primary"];
              const bgColors = ["bg-primary/10", "bg-secondary/10", "bg-tertiary/10", "bg-primary/10"];
              const color = colors[idx % colors.length];
              const bgColor = bgColors[idx % bgColors.length];
              return (
                <div
                  key={card.title}
                  className="group glass p-8 rounded-[32px] hover:border-primary/30 transition-all duration-500 hover:-translate-y-2 glow-accent"
                >
                  <div
                    className={`w-16 h-16 rounded-2xl ${bgColor} flex items-center justify-center text-${color} mb-8 group-hover:scale-110 transition-transform`}
                  >
                    <span className="material-symbols-outlined text-3xl">
                      {card.icon}
                    </span>
                  </div>
                  <h3
                    className="text-xl font-bold text-on-surface mb-4"
                    style={{ fontFamily: "var(--font-headline)" }}
                  >
                    {card.title}
                  </h3>
                  <p className="text-sm text-on-surface-variant leading-relaxed">
                    {card.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Recruitment Analytics */}
      <section className="py-[120px]">
        <div className="max-w-[1280px] mx-auto px-6">
          <div className="glass p-10 md:p-16 rounded-[40px]">
            <div className="flex flex-col md:flex-row justify-between items-end gap-6 mb-16">
              <div className="max-w-xl">
                <p className="text-xs font-bold text-secondary uppercase tracking-[0.3em] mb-4">
                  {metrics.subtitle}
                </p>
                <h2
                  className="text-4xl font-bold text-on-surface"
                  style={{ fontFamily: "var(--font-headline)" }}
                >
                  {metrics.title}
                </h2>
              </div>
              <div className="flex gap-2 p-1 bg-surface-container rounded-xl border border-outline-variant/30">
                <button className="px-4 py-2 rounded-lg text-sm font-bold text-on-surface-variant hover:text-primary transition-colors">
                  Q1 2025
                </button>
                <button className="px-4 py-2 rounded-lg bg-gradient-primary text-on-primary text-sm font-bold shadow-sm">
                  Full Year
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              {/* Bar Chart */}
              <div className="lg:col-span-8 glass-card p-8 rounded-[32px]">
                <div className="flex items-center justify-between mb-12">
                  <h4
                    className="text-xl font-bold text-on-surface"
                    style={{ fontFamily: "var(--font-headline)" }}
                  >
                    Hiring Velocity
                  </h4>
                  <div className="flex gap-6">
                    <div className="flex items-center gap-2">
                      <span className="w-3 h-3 rounded-full bg-gradient-primary shadow-[0_0_8px_rgba(37,99,235,0.4)]" />
                      <span className="text-xs text-on-surface-variant">
                        Target
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="w-3 h-3 rounded-full bg-gradient-secondary shadow-[0_0_8px_rgba(6,182,212,0.4)]" />
                      <span className="text-xs text-on-surface-variant">
                        Actual
                      </span>
                    </div>
                  </div>
                </div>
                <div className="h-64 flex items-end justify-between gap-4">
                  {[
                    { h: "h-40", fill: "h-3/4", type: "primary" },
                    { h: "h-44", fill: "h-2/3", type: "secondary" },
                    { h: "h-48", fill: "h-4/5", type: "primary" },
                    { h: "h-52", fill: "h-5/6", type: "secondary" },
                    { h: "h-44", fill: "h-3/5", type: "primary" },
                    { h: "h-60", fill: "h-full", type: "secondary" },
                  ].map((bar, i) => (
                    <div
                      key={i}
                      className={`w-full bg-surface-container rounded-t-xl relative group ${bar.h}`}
                    >
                      <div
                        className={`absolute bottom-0 w-full rounded-t-xl ${bar.fill} transition-all duration-500 group-hover:brightness-110 ${
                          bar.type === "primary"
                            ? "bg-primary/30"
                            : "bg-secondary-container/40"
                        } ${
                          bar.type === "secondary" && i === 5
                            ? "shadow-[0_-5px_15px_rgba(6,182,212,0.2)]"
                            : ""
                        }`}
                      />
                    </div>
                  ))}
                </div>
                <div className="mt-8 flex justify-between px-2 text-[10px] font-bold text-on-surface-variant/40 tracking-widest uppercase">
                  <span>Jan</span>
                  <span>Feb</span>
                  <span>Mar</span>
                  <span>Apr</span>
                  <span>May</span>
                  <span>Jun</span>
                </div>
              </div>

              {/* Side Stats */}
              <div className="lg:col-span-4 flex flex-col gap-8">
                {/* Donut */}
                <div className="glass-card p-8 rounded-[32px] flex-1 flex flex-col items-center justify-center text-center">
                  <h5 className="text-xs font-bold text-on-surface-variant uppercase tracking-widest mb-6">
                    Offer Acceptance
                  </h5>
                  <div className="relative w-40 h-40 mb-4">
                    <svg className="w-full h-full transform -rotate-90">
                      <circle
                        className="text-surface-container"
                        cx="80"
                        cy="80"
                        fill="transparent"
                        r="70"
                        stroke="currentColor"
                        strokeWidth="10"
                      />
                      <circle
                        className="text-secondary"
                        cx="80"
                        cy="80"
                        fill="transparent"
                        r="70"
                        stroke="currentColor"
                        strokeDasharray="440"
                        strokeDashoffset={440 - (440 * (metrics.acceptanceRate || 92)) / 100}
                        strokeLinecap="round"
                        strokeWidth="10"
                        style={{
                          filter: "drop-shadow(0 0 6px rgba(87,223,254,0.4))",
                        }}
                      />
                    </svg>
                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                      <span
                        className="text-4xl font-extrabold text-on-surface"
                        style={{ fontFamily: "var(--font-headline)" }}
                      >
                        {metrics.acceptanceRate}%
                      </span>
                    </div>
                  </div>
                  <p className="text-xs font-bold text-secondary tracking-widest">
                    +5% MOM GROWTH
                  </p>
                </div>

                {/* Time to Hire */}
                <div className="bg-primary/8 glass p-8 rounded-[32px] flex items-center justify-between shadow-xl">
                  <div>
                    <p className="text-xs font-bold text-primary uppercase tracking-widest mb-1">
                      Time to Hire
                    </p>
                    <h4
                      className="text-4xl font-extrabold text-on-surface"
                      style={{ fontFamily: "var(--font-headline)" }}
                    >
                      {metrics.timeToHire} Days
                    </h4>
                  </div>
                  <div className="w-14 h-14 rounded-2xl bg-gradient-primary text-on-primary flex items-center justify-center shadow-[0_0_20px_rgba(180,197,255,0.3)]">
                    <span className="material-symbols-outlined text-3xl font-bold">
                      timer
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      <section id="projects" className="py-[120px]">
        <div className="max-w-[1280px] mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <p className="text-xs font-bold text-primary uppercase tracking-[0.3em] mb-4">
              {projects.subtitle}
            </p>
            <h2
              className="text-4xl font-bold text-on-surface"
              style={{ fontFamily: "var(--font-headline)" }}
            >
              {projects.title}
            </h2>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {projects.list?.map((project: any, i: number) => (
              <div key={i} className="group relative overflow-hidden rounded-[40px] h-[550px] glass">
                <div
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-1000 group-hover:scale-110 opacity-60"
                  style={{
                    backgroundImage: `url('${project.image}')`,
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#050b18] via-transparent to-transparent" />
                <div className="absolute inset-0 p-10 flex flex-col justify-end transition-all duration-500 group-hover:bg-[#050b18]/40">
                  <div className="flex gap-3 mb-6">
                    {project.tags?.map((tag: string) => (
                      <span
                        key={tag}
                        className="px-4 py-1.5 rounded-full border border-white/20 bg-white/10 text-[10px] font-extrabold tracking-widest text-white uppercase backdrop-blur-sm"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <h3
                    className="text-3xl font-extrabold text-white mb-4"
                    style={{ fontFamily: "var(--font-headline)" }}
                  >
                    {project.title}
                  </h3>
                  <p className="text-base text-white/80 opacity-0 group-hover:opacity-100 transition-opacity duration-500 max-w-md mb-8">
                    {project.desc}
                  </p>
                  <a
                    href="#contact"
                    className="w-14 h-14 rounded-full bg-gradient-primary text-on-primary flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-500 hover:scale-110 shadow-lg shadow-primary/20"
                  >
                    <span className="material-symbols-outlined font-bold">
                      arrow_forward
                    </span>
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Experience Timeline */}
      <section id="experience" className="py-[120px]">
        <div className="max-w-[1280px] mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-20">
            <p className="text-xs font-bold text-primary uppercase tracking-[0.3em] mb-4">
              {experience.subtitle}
            </p>
            <h2
              className="text-4xl font-bold text-on-surface"
              style={{ fontFamily: "var(--font-headline)" }}
            >
              {experience.title}
            </h2>
          </div>

          <div className="relative max-w-4xl mx-auto before:content-[''] before:absolute before:left-1/2 before:top-0 before:bottom-0 before:w-px before:bg-outline-variant/30 before:hidden md:before:block">
            {experience.list?.map((item: any, idx: number) => {
              const isEven = idx % 2 === 0;
              const dotColor = isEven
                ? "bg-primary shadow-[0_0_15px_rgba(180,197,255,0.4)]"
                : "bg-secondary shadow-[0_0_15px_rgba(87,223,254,0.4)]";
              const hoverBorderColor = isEven
                ? "hover:border-primary/30"
                : "hover:border-secondary/30";
              const subtitleColor = isEven ? "text-secondary" : "text-primary";
              return (
                <div
                  key={idx}
                  className="relative mb-24 md:flex items-center justify-between w-full"
                >
                  {isEven ? (
                    <>
                      <div className="md:w-[45%] md:text-right">
                        <div className={`glass p-8 rounded-3xl ${hoverBorderColor} transition-all hover:scale-[1.02]`}>
                          <span className="text-xs font-bold text-primary tracking-widest mb-3 block">
                            {item.year}
                          </span>
                          <h4
                            className="text-xl font-bold text-on-surface mb-2"
                            style={{ fontFamily: "var(--font-headline)" }}
                          >
                            {item.role}
                          </h4>
                          <p className={`text-sm ${subtitleColor} font-bold mb-4 uppercase`}>
                            {item.company}
                          </p>
                          <p className="text-sm text-on-surface-variant leading-relaxed">
                            {item.desc}
                          </p>
                        </div>
                      </div>
                      <div className={`absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-4 ${dotColor} rounded-full hidden md:block`} />
                      <div className="md:w-[45%]" />
                    </>
                  ) : (
                    <>
                      <div className="md:w-[45%]" />
                      <div className={`absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-4 ${dotColor} rounded-full hidden md:block`} />
                      <div className="md:w-[45%]">
                        <div className={`glass p-8 rounded-3xl ${hoverBorderColor} transition-all hover:scale-[1.02]`}>
                          <span className="text-xs font-bold text-secondary tracking-widest mb-3 block">
                            {item.year}
                          </span>
                          <h4
                            className="text-xl font-bold text-on-surface mb-2"
                            style={{ fontFamily: "var(--font-headline)" }}
                          >
                            {item.role}
                          </h4>
                          <p className={`text-sm ${subtitleColor} font-bold mb-4 uppercase`}>
                            {item.company}
                          </p>
                          <p className="text-sm text-on-surface-variant leading-relaxed">
                            {item.desc}
                          </p>
                        </div>
                      </div>
                    </>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section className="py-[120px]">
        <div className="max-w-[1280px] mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
            {/* Soft Skills */}
            <div className="glass p-12 rounded-[32px]">
              <h2
                className="text-3xl font-extrabold text-on-surface mb-12"
                style={{ fontFamily: "var(--font-headline)" }}
              >
                Soft Skills Mastery
              </h2>
              <div className="space-y-12">
                {skills.softSkills?.map((skill: any) => {
                  const colors = ["primary", "secondary", "tertiary"];
                  const skillColor = colors[Math.floor(Math.random() * colors.length)];
                  return (
                    <div key={skill.name}>
                      <div className="flex justify-between mb-4">
                        <span className="text-lg font-bold text-on-surface">
                          {skill.name}
                        </span>
                        <span className={`text-sm font-bold text-primary`}>
                          {skill.value}%
                        </span>
                      </div>
                      <div className="h-2 w-full bg-surface-container rounded-full overflow-hidden">
                        <div
                          className="h-full rounded-full progress-shine bg-gradient-to-r from-primary to-secondary"
                          style={{
                            width: `${skill.value}%`,
                            boxShadow: "0 0 10px rgba(180,197,255,0.3)",
                          }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* HR Tech Stack */}
            <div className="glass p-12 rounded-[32px]">
              <h2
                className="text-3xl font-extrabold text-on-surface mb-12"
                style={{ fontFamily: "var(--font-headline)" }}
              >
                HR Tech Stack
              </h2>
              <div className="grid grid-cols-2 gap-6">
                {skills.techStack?.map((tool: any, idx: number) => {
                  const colors = ["primary", "secondary", "tertiary"];
                  const color = colors[idx % colors.length];
                  return (
                    <div
                      key={tool.name}
                      className="p-6 rounded-2xl glass-card flex items-center gap-4 hover:bg-surface-container-high/50 transition-colors glow-accent"
                    >
                      <div
                        className={`w-12 h-12 rounded-xl bg-${color}/10 flex items-center justify-center text-${color}`}
                      >
                        <span className="material-symbols-outlined">
                          {tool.icon}
                        </span>
                      </div>
                      <div>
                        <p className="text-sm font-extrabold text-on-surface">
                          {tool.name}
                        </p>
                        <p className="text-[10px] text-on-surface-variant font-bold uppercase tracking-widest">
                          {tool.level}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonial */}
      <section className="py-[120px]">
        <div className="max-w-[1280px] mx-auto px-6">
          <div className="glass p-12 md:p-20 rounded-[48px] relative overflow-hidden text-center max-w-4xl mx-auto">
            <div className="absolute top-10 right-10 opacity-[0.03]">
              <span className="material-symbols-outlined text-[160px] text-primary">
                format_quote
              </span>
            </div>
            <div className="flex items-center justify-center gap-2 mb-10">
              {[...Array(5)].map((_, i) => (
                <span
                  key={i}
                  className="material-symbols-outlined text-secondary"
                  style={{
                    fontVariationSettings: "'FILL' 1",
                  }}
                >
                  star
                </span>
              ))}
            </div>
            <blockquote
              className="text-2xl md:text-4xl font-bold leading-tight mb-12 italic text-on-surface/90"
              style={{
                fontFamily: "var(--font-headline)",
                letterSpacing: "-0.01em",
              }}
            >
              &ldquo;{testimonial.quote}&rdquo;
            </blockquote>
            <div className="flex flex-col items-center gap-4">
              <div className="w-20 h-20 rounded-full border-2 border-primary p-1">
                <div className="w-full h-full rounded-full bg-primary/10" />
              </div>
              <div>
                <p
                  className="text-xl font-bold text-on-surface"
                  style={{ fontFamily: "var(--font-headline)" }}
                >
                  {testimonial.author}
                </p>
                <p className="text-xs font-bold text-primary tracking-widest uppercase">
                  {testimonial.authorRole}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-[120px]">
        <div className="max-w-[1280px] mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
            {/* Contact Info */}
            <div className="glass p-12 rounded-[40px]">
              <h2
                className="text-5xl font-extrabold mb-8 leading-tight text-on-surface"
                style={{
                  fontFamily: "var(--font-headline)",
                  letterSpacing: "-0.02em",
                }}
              >
                {contact.titleLine1} <br />
                <span className="text-gradient">{contact.titleLine2}</span>
              </h2>
              <p className="text-lg text-on-surface-variant mb-12">
                {contact.description}
              </p>
              <div className="space-y-8">
                <div className="flex items-center gap-6 group">
                  <div className="w-14 h-14 rounded-2xl glass-card flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
                    <span className="material-symbols-outlined">mail</span>
                  </div>
                  <p className="text-xl font-bold text-on-surface">
                    {contact.email}
                  </p>
                </div>
                <div className="flex items-center gap-6 group">
                  <div className="w-14 h-14 rounded-2xl glass-card flex items-center justify-center text-secondary group-hover:scale-110 transition-transform">
                    <span className="material-symbols-outlined">call</span>
                  </div>
                  <p className="text-xl font-bold text-on-surface">
                    {contact.phone}
                  </p>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <ContactForm />
          </div>
        </div>
      </section>
    </>
  );
}
