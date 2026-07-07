import Image from "next/image";
import BackgroundCanvas from "@/components/BackgroundCanvas";
import CounterAnimation from "@/components/CounterAnimation";
import TitleRotator from "@/components/TitleRotator";

export default function Home() {
  return (
    <>
      <BackgroundCanvas />

      {/* ═══════════════════════════════════════════════════
          HERO SECTION
      ═══════════════════════════════════════════════════ */}
      <section
        id="home"
        className="min-h-screen pt-40 pb-20 flex items-center"
      >
        <div className="max-w-[1280px] mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          {/* Left Content */}
          <div className="lg:col-span-7 glass p-10 md:p-16 rounded-[32px]">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/5 text-primary border border-primary/15 text-xs font-bold mb-8 w-fit tracking-widest uppercase">
              <span className="w-2 h-2 rounded-full bg-secondary-container animate-pulse shadow-[0_0_10px_rgba(87,223,254,0.6)]" />
              Available for new opportunities
            </div>

            <h1
              className="text-5xl md:text-7xl font-extrabold mb-6 leading-tight text-on-surface"
              style={{ fontFamily: "var(--font-headline)", letterSpacing: "-0.02em" }}
            >
              Bridging Talent <br /> &amp;{" "}
              <span className="text-gradient">Strategic Vision.</span>
            </h1>

            <div className="h-10 mb-8">
              <TitleRotator />
            </div>

            <div className="flex flex-wrap gap-4">
              <a
                href="#contact"
                className="px-8 py-4 bg-gradient-primary text-on-primary rounded-xl font-bold flex items-center gap-2 hover:translate-y-[-2px] transition-all shadow-xl shadow-primary/15"
              >
                Contact Me{" "}
                <span className="material-symbols-outlined">arrow_forward</span>
              </a>
              <button className="px-8 py-4 bg-surface-container border border-outline-variant/50 text-on-surface rounded-xl font-bold flex items-center gap-2 hover:bg-surface-container-high transition-all">
                <span className="material-symbols-outlined">download</span>{" "}
                Download Resume
              </button>
            </div>
          </div>

          {/* Right — Profile Image */}
          <div className="lg:col-span-5 relative">
            {/* Floating Skill Chips */}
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
                  <div className="flex -space-x-3">
                    <div className="w-10 h-10 rounded-full border-2 border-surface bg-primary/10 backdrop-blur-sm" />
                    <div className="w-10 h-10 rounded-full border-2 border-surface bg-primary/20 backdrop-blur-sm" />
                    <div className="w-10 h-10 rounded-full border-2 border-surface bg-gradient-primary text-on-primary flex items-center justify-center text-[10px] font-bold">
                      +500
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════
          ABOUT & STATS
      ═══════════════════════════════════════════════════ */}
      <section id="about" className="py-[120px]">
        <div className="max-w-[1280px] mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            {/* Philosophy Card */}
            <div className="glass p-10 md:p-12 rounded-[32px]">
              <p className="text-xs font-bold text-primary uppercase tracking-[0.3em] mb-6">
                Philosophy
              </p>
              <h2
                className="text-4xl font-bold mb-8 leading-tight text-on-surface"
                style={{ fontFamily: "var(--font-headline)" }}
              >
                People-First, <br />
                Data-Driven Leadership
              </h2>
              <p className="text-lg text-on-surface-variant mb-10 leading-relaxed">
                I believe that the heart of every successful organization is its
                people. My mission is to build robust, inclusive cultures where
                talent doesn&apos;t just work—it thrives. With a focus on
                strategic scaling and operational excellence.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="p-6 rounded-2xl glass-card glow-accent">
                  <span className="material-symbols-outlined text-primary text-3xl mb-4">
                    diversity_3
                  </span>
                  <h4
                    className="text-lg font-bold text-on-surface mb-2"
                    style={{ fontFamily: "var(--font-headline)" }}
                  >
                    Inclusivity
                  </h4>
                  <p className="text-sm text-on-surface-variant">
                    Fostering diverse environments where every voice matters.
                  </p>
                </div>
                <div className="p-6 rounded-2xl glass-card glow-accent">
                  <span className="material-symbols-outlined text-secondary text-3xl mb-4">
                    trending_up
                  </span>
                  <h4
                    className="text-lg font-bold text-on-surface mb-2"
                    style={{ fontFamily: "var(--font-headline)" }}
                  >
                    Growth
                  </h4>
                  <p className="text-sm text-on-surface-variant">
                    Empowering employees through continuous learning pathways.
                  </p>
                </div>
              </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 gap-6">
              <div className="p-10 rounded-[32px] glass flex flex-col justify-between aspect-square float-anim">
                <CounterAnimation
                  target={8}
                  suffix=""
                  className="text-6xl font-bold text-primary"
                />
                <div
                  className="text-lg font-medium leading-tight text-on-surface-variant"
                  style={{ fontFamily: "var(--font-headline)" }}
                >
                  Years of Strategic <br />
                  HR Experience
                </div>
              </div>
              <div className="p-10 rounded-[32px] glass bg-primary/5 flex flex-col justify-between aspect-square mt-12 float-anim-delay">
                <CounterAnimation
                  target={1200}
                  className="text-6xl font-bold text-primary"
                />
                <div
                  className="text-lg font-medium leading-tight text-primary"
                  style={{ fontFamily: "var(--font-headline)" }}
                >
                  Employees <br />
                  Supported Globally
                </div>
              </div>
              <div className="p-10 rounded-[32px] glass bg-secondary/5 flex flex-col justify-between aspect-square -mt-12 float-anim">
                <CounterAnimation
                  target={5000}
                  className="text-6xl font-bold text-secondary"
                />
                <div
                  className="text-lg font-medium leading-tight text-secondary"
                  style={{ fontFamily: "var(--font-headline)" }}
                >
                  Interviews <br />
                  Conducted
                </div>
              </div>
              <div className="p-10 rounded-[32px] glass flex flex-col justify-between aspect-square float-anim-delay">
                <CounterAnimation
                  target={98}
                  suffix="%"
                  className="text-6xl font-bold text-tertiary"
                />
                <div
                  className="text-lg font-medium leading-tight text-on-surface-variant"
                  style={{ fontFamily: "var(--font-headline)" }}
                >
                  Retention Rate <br />
                  Improvement
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════
          EXPERTISE CARDS
      ═══════════════════════════════════════════════════ */}
      <section className="py-[120px]">
        <div className="max-w-[1280px] mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <p className="text-xs font-bold text-primary uppercase tracking-[0.3em] mb-4">
              Service Pillars
            </p>
            <h2
              className="text-4xl font-bold text-on-surface"
              style={{ fontFamily: "var(--font-headline)" }}
            >
              Core HR Expertise
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: "person_search",
                title: "Talent Acquisition",
                desc: "Strategic sourcing and multi-channel recruitment for high-growth tech firms.",
                color: "primary",
                bgColor: "bg-primary/10",
              },
              {
                icon: "settings_account_box",
                title: "HR Operations",
                desc: "Streamlining payroll, benefits, and policy implementation with tech-first solutions.",
                color: "secondary",
                bgColor: "bg-secondary/10",
              },
              {
                icon: "groups",
                title: "Employee Relations",
                desc: "Nurturing a positive culture through mediation and engagement programs.",
                color: "tertiary",
                bgColor: "bg-tertiary/10",
              },
              {
                icon: "gavel",
                title: "Compliance",
                desc: "Ensuring total adherence to labor laws and ethical workplace standards.",
                color: "primary",
                bgColor: "bg-primary/10",
              },
            ].map((card) => (
              <div
                key={card.title}
                className="group glass p-8 rounded-[32px] hover:border-primary/30 transition-all duration-500 hover:-translate-y-2 glow-accent"
              >
                <div
                  className={`w-16 h-16 rounded-2xl ${card.bgColor} flex items-center justify-center text-${card.color} mb-8 group-hover:scale-110 transition-transform`}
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
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════
          RECRUITMENT ANALYTICS
      ═══════════════════════════════════════════════════ */}
      <section className="py-[120px]">
        <div className="max-w-[1280px] mx-auto px-6">
          <div className="glass p-10 md:p-16 rounded-[40px]">
            <div className="flex flex-col md:flex-row justify-between items-end gap-6 mb-16">
              <div className="max-w-xl">
                <p className="text-xs font-bold text-secondary uppercase tracking-[0.3em] mb-4">
                  Metrics
                </p>
                <h2
                  className="text-4xl font-bold text-on-surface"
                  style={{ fontFamily: "var(--font-headline)" }}
                >
                  Data-Driven Performance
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
                        strokeDashoffset="44"
                        strokeLinecap="round"
                        strokeWidth="10"
                        style={{
                          filter: "drop-shadow(0 0 6px rgba(0,104,122,0.4))",
                        }}
                      />
                    </svg>
                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                      <span
                        className="text-4xl font-extrabold text-on-surface"
                        style={{ fontFamily: "var(--font-headline)" }}
                      >
                        92%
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
                      18 Days
                    </h4>
                  </div>
                  <div className="w-14 h-14 rounded-2xl bg-gradient-primary text-on-primary flex items-center justify-center shadow-[0_0_20px_rgba(37,99,235,0.3)]">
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

      {/* ═══════════════════════════════════════════════════
          FEATURED PROJECTS
      ═══════════════════════════════════════════════════ */}
      <section id="projects" className="py-[120px]">
        <div className="max-w-[1280px] mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <p className="text-xs font-bold text-primary uppercase tracking-[0.3em] mb-4">
              Case Studies
            </p>
            <h2
              className="text-4xl font-bold text-on-surface"
              style={{ fontFamily: "var(--font-headline)" }}
            >
              Featured Strategic Initiatives
            </h2>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Project 1 */}
            <div className="group relative overflow-hidden rounded-[40px] h-[550px] glass">
              <div
                className="absolute inset-0 bg-cover bg-center transition-transform duration-1000 group-hover:scale-110 opacity-70"
                style={{
                  backgroundImage:
                    "url('https://lh3.googleusercontent.com/aida-public/AB6AXuB7dBKp-XM_trCjcZEfniZWTDAsQkYuMOYktzopcKiGzAQfAhYOaKGbOsOqdesQtFtpWg-nDf16a6JkG3kqVatYjI3BzEndnQ3xpiomwnjaL0O6ZPzXGX3JrtWTj5q_5xbuml-PGPEmhLIzkB1lxzCGEG__HWQjVSd95Ju62VYzS5fDA6xLTS5ZoMMft3WRvig-2foNCidL-dVJS1QiRPZd6YJ5jHqXrJnEaBFxB8ds-Gqufk0qyzNqonBGHYsm8DhZzW_IYAGCdQ')",
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-transparent" />
              <div className="absolute inset-0 p-10 flex flex-col justify-end transition-all duration-500 group-hover:bg-white/30">
                <div className="flex gap-3 mb-6">
                  <span className="px-4 py-1.5 rounded-full border border-outline-variant/40 bg-surface/80 text-[10px] font-extrabold tracking-widest text-on-surface uppercase backdrop-blur-sm">
                    Tech Scale
                  </span>
                  <span className="px-4 py-1.5 rounded-full border border-outline-variant/40 bg-surface/80 text-[10px] font-extrabold tracking-widest text-on-surface uppercase backdrop-blur-sm">
                    HRMS
                  </span>
                </div>
                <h3
                  className="text-3xl font-extrabold text-on-surface mb-4"
                  style={{ fontFamily: "var(--font-headline)" }}
                >
                  HRMS Implementation
                </h3>
                <p className="text-base text-on-surface-variant opacity-0 group-hover:opacity-100 transition-opacity duration-500 max-w-md mb-8">
                  Revolutionized global payroll and employee lifecycle
                  management for a workforce of 2,500 across 3 continents.
                </p>
                <button className="w-14 h-14 rounded-full bg-gradient-primary text-on-primary flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-500 hover:scale-110 shadow-lg shadow-primary/20">
                  <span className="material-symbols-outlined font-bold">
                    arrow_forward
                  </span>
                </button>
              </div>
            </div>

            {/* Project 2 */}
            <div className="group relative overflow-hidden rounded-[40px] h-[550px] glass">
              <div
                className="absolute inset-0 bg-cover bg-center transition-transform duration-1000 group-hover:scale-110 opacity-70"
                style={{
                  backgroundImage:
                    "url('https://lh3.googleusercontent.com/aida-public/AB6AXuAaLCxF9ebwKVcszdCQLWYw1PrPs7uC9YQBWEYs2CsdmM4OnOy0LuqsE7MI4FcFgekNCy_iJekAdvdS6BitGqrSbU_luqx3vLmpkDZYydNJtF8IlJl5JWOyUqURZdQw2SL1DrTavc_NRVjbgdU1-jZX5joSVqIwRv6RJPxab5MtbSpe1v4YKUrb23dB4yLS27WYcueDwSkVlEAs1O0ztDe-y2axAeInIGRnho73wIgapT5cY4DHhMahoqeoTvpizTO4BWliNiEi9w')",
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-transparent" />
              <div className="absolute inset-0 p-10 flex flex-col justify-end transition-all duration-500 group-hover:bg-white/30">
                <div className="flex gap-3 mb-6">
                  <span className="px-4 py-1.5 rounded-full border border-outline-variant/40 bg-surface/80 text-[10px] font-extrabold tracking-widest text-on-surface uppercase backdrop-blur-sm">
                    Campus
                  </span>
                  <span className="px-4 py-1.5 rounded-full border border-outline-variant/40 bg-surface/80 text-[10px] font-extrabold tracking-widest text-on-surface uppercase backdrop-blur-sm">
                    Pipeline
                  </span>
                </div>
                <h3
                  className="text-3xl font-extrabold text-on-surface mb-4"
                  style={{ fontFamily: "var(--font-headline)" }}
                >
                  Campus Recruitment Drive
                </h3>
                <p className="text-base text-on-surface-variant opacity-0 group-hover:opacity-100 transition-opacity duration-500 max-w-md mb-8">
                  Onboarded 150+ high-potential freshers through a gamified
                  assessment and pan-national university tour.
                </p>
                <button className="w-14 h-14 rounded-full bg-gradient-primary text-on-primary flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-500 hover:scale-110 shadow-lg shadow-primary/20">
                  <span className="material-symbols-outlined font-bold">
                    arrow_forward
                  </span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════
          EXPERIENCE TIMELINE
      ═══════════════════════════════════════════════════ */}
      <section id="experience" className="py-[120px]">
        <div className="max-w-[1280px] mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-20">
            <p className="text-xs font-bold text-primary uppercase tracking-[0.3em] mb-4">
              The Journey
            </p>
            <h2
              className="text-4xl font-bold text-on-surface"
              style={{ fontFamily: "var(--font-headline)" }}
            >
              Professional Experience
            </h2>
          </div>

          <div className="relative max-w-4xl mx-auto before:content-[''] before:absolute before:left-1/2 before:top-0 before:bottom-0 before:w-px before:bg-outline-variant/30 before:hidden md:before:block">
            {/* Experience 1 */}
            <div className="relative mb-24 md:flex items-center justify-between w-full">
              <div className="md:w-[45%] md:text-right">
                <div className="glass p-8 rounded-3xl hover:border-primary/30 transition-all hover:scale-[1.02]">
                  <span className="text-xs font-bold text-primary tracking-widest mb-3 block">
                    2023 - Present
                  </span>
                  <h4
                    className="text-xl font-bold text-on-surface mb-2"
                    style={{ fontFamily: "var(--font-headline)" }}
                  >
                    Senior People Ops Lead
                  </h4>
                  <p className="text-sm text-secondary font-bold mb-4 uppercase">
                    NexGen Technologies
                  </p>
                  <p className="text-sm text-on-surface-variant leading-relaxed">
                    Spearheaded the scaling of the engineering team from 50 to
                    300 while maintaining a 95% culture-fit score.
                  </p>
                </div>
              </div>
              <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-4 bg-primary rounded-full shadow-[0_0_15px_rgba(0,74,198,0.4)] hidden md:block" />
              <div className="md:w-[45%]" />
            </div>

            {/* Experience 2 */}
            <div className="relative mb-24 md:flex items-center justify-between w-full">
              <div className="md:w-[45%]" />
              <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-4 bg-secondary rounded-full shadow-[0_0_15px_rgba(0,104,122,0.4)] hidden md:block" />
              <div className="md:w-[45%]">
                <div className="glass p-8 rounded-3xl hover:border-secondary/30 transition-all hover:scale-[1.02]">
                  <span className="text-xs font-bold text-secondary tracking-widest mb-3 block">
                    2020 - 2023
                  </span>
                  <h4
                    className="text-xl font-bold text-on-surface mb-2"
                    style={{ fontFamily: "var(--font-headline)" }}
                  >
                    HR Generalist
                  </h4>
                  <p className="text-sm text-primary font-bold mb-4 uppercase">
                    Skyline Solutions
                  </p>
                  <p className="text-sm text-on-surface-variant leading-relaxed">
                    Managed end-to-end HR processes including payroll, policy
                    audits, and employee engagement surveys.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════
          SKILLS SECTION
      ═══════════════════════════════════════════════════ */}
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
                {[
                  {
                    name: "Strategic Leadership",
                    value: 95,
                    color: "primary",
                  },
                  {
                    name: "Conflict Resolution",
                    value: 90,
                    color: "secondary",
                  },
                  {
                    name: "Stakeholder Management",
                    value: 88,
                    color: "tertiary",
                  },
                  {
                    name: "Team Development",
                    value: 92,
                    color: "primary",
                  },
                ].map((skill) => (
                  <div key={skill.name}>
                    <div className="flex justify-between mb-4">
                      <span className="text-lg font-bold text-on-surface">
                        {skill.name}
                      </span>
                      <span className={`text-sm font-bold text-${skill.color}`}>
                        {skill.value}%
                      </span>
                    </div>
                    <div className="h-2 w-full bg-surface-container rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full progress-shine ${
                          skill.color === "primary"
                            ? "bg-gradient-to-r from-primary to-primary-container"
                            : skill.color === "secondary"
                            ? "bg-gradient-to-r from-secondary to-secondary-container"
                            : "bg-gradient-to-r from-tertiary to-tertiary-container"
                        }`}
                        style={{
                          width: `${skill.value}%`,
                          boxShadow:
                            skill.color === "primary"
                              ? "0 0 10px rgba(0,74,198,0.3)"
                              : skill.color === "secondary"
                              ? "0 0 10px rgba(0,104,122,0.3)"
                              : "0 0 10px rgba(0,96,86,0.3)",
                        }}
                      />
                    </div>
                  </div>
                ))}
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
                {[
                  {
                    icon: "data_object",
                    name: "Workday",
                    level: "Expert",
                    color: "primary",
                  },
                  {
                    icon: "psychology",
                    name: "Lever",
                    level: "Master",
                    color: "secondary",
                  },
                  {
                    icon: "analytics",
                    name: "BambooHR",
                    level: "Expert",
                    color: "tertiary",
                  },
                  {
                    icon: "hub",
                    name: "Greenhouse",
                    level: "Advanced",
                    color: "primary",
                  },
                ].map((tool) => (
                  <div
                    key={tool.name}
                    className="p-6 rounded-2xl glass-card flex items-center gap-4 hover:bg-surface-container-high/50 transition-colors glow-accent"
                  >
                    <div
                      className={`w-12 h-12 rounded-xl bg-${tool.color}/10 flex items-center justify-center text-${tool.color}`}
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
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════
          TESTIMONIAL
      ═══════════════════════════════════════════════════ */}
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
                  className="material-symbols-outlined text-secondary-container"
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
              &ldquo;A rare talent who understands both the nuance of human
              emotion and the cold hard reality of business scaling. Our hiring
              speed doubled without compromising quality.&rdquo;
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
                  Sarah Jenkins
                </p>
                <p className="text-xs font-bold text-primary tracking-widest uppercase">
                  CEO, FutureTech Systems
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════
          CONTACT SECTION
      ═══════════════════════════════════════════════════ */}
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
                Let&apos;s build your <br />
                <span className="text-gradient">ideal culture.</span>
              </h2>
              <p className="text-lg text-on-surface-variant mb-12">
                Scaling a startup or optimizing an enterprise? I&apos;m ready to
                bring strategic HR excellence to your mission.
              </p>
              <div className="space-y-8">
                <div className="flex items-center gap-6 group">
                  <div className="w-14 h-14 rounded-2xl glass-card flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
                    <span className="material-symbols-outlined">mail</span>
                  </div>
                  <p className="text-xl font-bold text-on-surface">
                    hello@elitehrportfolio.com
                  </p>
                </div>
                <div className="flex items-center gap-6 group">
                  <div className="w-14 h-14 rounded-2xl glass-card flex items-center justify-center text-secondary group-hover:scale-110 transition-transform">
                    <span className="material-symbols-outlined">call</span>
                  </div>
                  <p className="text-xl font-bold text-on-surface">
                    +1 (555) 000-1122
                  </p>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="glass p-10 md:p-12 rounded-[40px] shadow-2xl">
              <form className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs font-bold text-on-surface-variant uppercase tracking-widest mb-3 px-1">
                      Name
                    </label>
                    <input
                      className="w-full bg-surface-container border border-outline-variant/40 rounded-2xl p-4 text-on-surface placeholder:text-on-surface-variant/50 focus:ring-2 focus:ring-primary focus:outline-none transition-all"
                      placeholder="John Doe"
                      type="text"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-on-surface-variant uppercase tracking-widest mb-3 px-1">
                      Email
                    </label>
                    <input
                      className="w-full bg-surface-container border border-outline-variant/40 rounded-2xl p-4 text-on-surface placeholder:text-on-surface-variant/50 focus:ring-2 focus:ring-primary focus:outline-none transition-all"
                      placeholder="john@example.com"
                      type="email"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-bold text-on-surface-variant uppercase tracking-widest mb-3 px-1">
                    Message
                  </label>
                  <textarea
                    className="w-full bg-surface-container border border-outline-variant/40 rounded-2xl p-4 text-on-surface placeholder:text-on-surface-variant/50 focus:ring-2 focus:ring-primary focus:outline-none transition-all"
                    placeholder="How can I help you?"
                    rows={4}
                  />
                </div>
                <button
                  type="submit"
                  className="w-full py-5 bg-gradient-primary text-on-primary rounded-2xl font-extrabold shadow-xl shadow-primary/15 hover:translate-y-[-2px] transition-all hover:shadow-primary/25"
                >
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
