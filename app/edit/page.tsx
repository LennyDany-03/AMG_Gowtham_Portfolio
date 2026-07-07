"use client";

import { useEffect, useState } from "react";

export default function EditPage() {
  const [config, setConfig] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [saveStatus, setSaveStatus] = useState<"idle" | "success" | "error">("idle");
  const [activeTab, setActiveTab] = useState("navigation");
  const [resumeFile, setResumeFile] = useState<File | null>(null);

  // New item template states for adding rows
  const [newRotatorTitle, setNewRotatorTitle] = useState("");

  useEffect(() => {
    async function loadConfig() {
      try {
        const res = await fetch("/api/portfolio");
        const data = await res.json();
        setConfig(data);
      } catch (err) {
        console.error("Failed to load portfolio config:", err);
      } finally {
        setLoading(false);
      }
    }
    loadConfig();
  }, []);

  const handleTextChange = (path: string[], value: any) => {
    setConfig((prev: any) => {
      const updated = { ...prev };
      let current = updated;
      for (let i = 0; i < path.length - 1; i++) {
        if (!current[path[i]]) {
          current[path[i]] = {};
        }
        current = current[path[i]];
      }
      current[path[path.length - 1]] = value;
      return updated;
    });
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setSaveStatus("idle");

    try {
      const formData = new FormData();
      formData.append("config", JSON.stringify(config));
      if (resumeFile) {
        formData.append("resume", resumeFile);
      }

      const res = await fetch("/api/portfolio", {
        method: "POST",
        body: formData,
      });

      if (res.ok) {
        const data = await res.json();
        if (data.config) {
          setConfig(data.config);
        }
        setSaveStatus("success");
        setResumeFile(null);
      } else {
        setSaveStatus("error");
      }
    } catch (err) {
      console.error("Failed to save config:", err);
      setSaveStatus("error");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen pt-40 pb-20 flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin mb-4" />
          <p className="text-on-surface-variant font-medium">Loading editor panel...</p>
        </div>
      </div>
    );
  }

  if (!config) {
    return (
      <div className="min-h-screen pt-40 pb-20 flex items-center justify-center">
        <div className="text-center text-red-400">
          <span className="material-symbols-outlined text-6xl mb-4">error</span>
          <p className="text-xl font-bold">Failed to load configuration.</p>
        </div>
      </div>
    );
  }

  const tabs = [
    { id: "navigation", label: "Navigation & Footer", icon: "menu" },
    { id: "hero", label: "Hero Section", icon: "home" },
    { id: "about", label: "About & Stats", icon: "person" },
    { id: "expertise", label: "Pillars & Metrics", icon: "bar_chart" },
    { id: "projects", label: "Projects & Timeline", icon: "work" },
    { id: "skills", label: "Skills & Testimonial", icon: "star" },
    { id: "contact", label: "Contact Info", icon: "mail" },
  ];

  return (
    <div className="min-h-screen pt-36 pb-20 max-w-[1280px] mx-auto px-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
        <div>
          <h1 className="text-4xl font-extrabold text-white" style={{ fontFamily: "var(--font-headline)" }}>
            Portfolio Control Panel
          </h1>
          <p className="text-on-surface-variant text-sm mt-1">
            Customize and update every section, text value, asset, and config detail in real-time.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <a
            href="/"
            className="px-5 py-2.5 rounded-xl border border-outline-variant text-on-surface hover:bg-surface-container-high transition-all text-sm font-bold"
          >
            View Live Site
          </a>
          <a
            href="/messages"
            className="px-5 py-2.5 rounded-xl border border-outline-variant text-on-surface hover:bg-surface-container-high transition-all text-sm font-bold flex items-center gap-1.5"
          >
            <span className="material-symbols-outlined text-sm">inbox</span> Messages Inbox
          </a>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Navigation Sidebar */}
        <div className="lg:col-span-3 flex flex-col gap-2">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`w-full p-4 rounded-2xl flex items-center gap-3 font-semibold transition-all text-left ${
                activeTab === tab.id
                  ? "bg-primary text-on-primary shadow-lg shadow-primary/10"
                  : "glass text-on-surface-variant hover:text-white"
              }`}
            >
              <span className="material-symbols-outlined">{tab.icon}</span>
              <span className="text-sm">{tab.label}</span>
            </button>
          ))}
        </div>

        {/* Edit Form Content */}
        <div className="lg:col-span-9">
          <form onSubmit={handleSave} className="glass p-8 md:p-10 rounded-[32px] space-y-8">
            
            {/* TABS 1: NAVIGATION & FOOTER */}
            {activeTab === "navigation" && (
              <div className="space-y-6">
                <h3 className="text-2xl font-bold text-white mb-4 border-b border-outline-variant/30 pb-2">
                  Navigation & Footer Config
                </h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs font-bold text-on-surface-variant uppercase tracking-widest mb-3">Navbar Logo Text</label>
                    <input
                      required
                      type="text"
                      value={config.navbar?.logo || ""}
                      onChange={(e) => handleTextChange(["navbar", "logo"], e.target.value)}
                      className="w-full bg-surface-container border border-outline-variant/40 rounded-2xl p-4 text-on-surface focus:ring-2 focus:ring-primary focus:outline-none transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-on-surface-variant uppercase tracking-widest mb-3">Resume Download Button Text</label>
                    <input
                      required
                      type="text"
                      value={config.navbar?.resumeText || ""}
                      onChange={(e) => handleTextChange(["navbar", "resumeText"], e.target.value)}
                      className="w-full bg-surface-container border border-outline-variant/40 rounded-2xl p-4 text-on-surface focus:ring-2 focus:ring-primary focus:outline-none transition-all"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-on-surface-variant uppercase tracking-widest mb-3">Upload Resume PDF</label>
                  <div className="bg-surface-container border border-outline-variant/40 rounded-2xl p-6 flex flex-col md:flex-row items-center justify-between gap-4">
                    <div>
                      <p className="text-sm font-bold text-white">Current File Path:</p>
                      <p className="text-xs text-on-surface-variant truncate max-w-lg">
                        {config.resume?.url || "No resume file uploaded yet."}
                      </p>
                    </div>
                    <input
                      type="file"
                      accept=".pdf"
                      onChange={(e) => setResumeFile(e.target.files?.[0] || null)}
                      className="text-sm text-on-surface-variant file:mr-4 file:py-2.5 file:px-4 file:rounded-xl file:border-0 file:text-xs file:font-semibold file:bg-primary file:text-on-primary hover:file:opacity-90 file:cursor-pointer"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-on-surface-variant uppercase tracking-widest mb-3">Footer Copyright Text</label>
                  <input
                    required
                    type="text"
                    value={config.footer?.copyText || ""}
                    onChange={(e) => handleTextChange(["footer", "copyText"], e.target.value)}
                    className="w-full bg-surface-container border border-outline-variant/40 rounded-2xl p-4 text-on-surface focus:ring-2 focus:ring-primary focus:outline-none transition-all"
                  />
                </div>
              </div>
            )}

            {/* TABS 2: HERO SECTION */}
            {activeTab === "hero" && (
              <div className="space-y-6">
                <h3 className="text-2xl font-bold text-white mb-4 border-b border-outline-variant/30 pb-2">
                  Hero Section Setup
                </h3>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs font-bold text-on-surface-variant uppercase tracking-widest mb-3">Availability Badge Text</label>
                    <input
                      required
                      type="text"
                      value={config.hero?.badgeText || ""}
                      onChange={(e) => handleTextChange(["hero", "badgeText"], e.target.value)}
                      className="w-full bg-surface-container border border-outline-variant/40 rounded-2xl p-4 text-on-surface focus:ring-2 focus:ring-primary focus:outline-none transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-on-surface-variant uppercase tracking-widest mb-3">Contact Button Text</label>
                    <input
                      required
                      type="text"
                      value={config.hero?.contactBtnText || ""}
                      onChange={(e) => handleTextChange(["hero", "contactBtnText"], e.target.value)}
                      className="w-full bg-surface-container border border-outline-variant/40 rounded-2xl p-4 text-on-surface focus:ring-2 focus:ring-primary focus:outline-none transition-all"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs font-bold text-on-surface-variant uppercase tracking-widest mb-3">Heading Line 1</label>
                    <input
                      required
                      type="text"
                      value={config.hero?.titleLine1 || ""}
                      onChange={(e) => handleTextChange(["hero", "titleLine1"], e.target.value)}
                      className="w-full bg-surface-container border border-outline-variant/40 rounded-2xl p-4 text-on-surface focus:ring-2 focus:ring-primary focus:outline-none transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-on-surface-variant uppercase tracking-widest mb-3">Heading Line 2 (Gradient text)</label>
                    <input
                      required
                      type="text"
                      value={config.hero?.titleLine2 || ""}
                      onChange={(e) => handleTextChange(["hero", "titleLine2"], e.target.value)}
                      className="w-full bg-surface-container border border-outline-variant/40 rounded-2xl p-4 text-on-surface focus:ring-2 focus:ring-primary focus:outline-none transition-all"
                    />
                  </div>
                </div>

                {/* Rotator Titles */}
                <div>
                  <label className="block text-xs font-bold text-on-surface-variant uppercase tracking-widest mb-3">
                    Rotating Title Descriptions
                  </label>
                  <div className="space-y-3">
                    {config.hero?.rotatorTitles?.map((title: string, index: number) => (
                      <div key={index} className="flex gap-2">
                        <input
                          required
                          type="text"
                          value={title}
                          onChange={(e) => {
                            const updatedList = [...config.hero.rotatorTitles];
                            updatedList[index] = e.target.value;
                            handleTextChange(["hero", "rotatorTitles"], updatedList);
                          }}
                          className="flex-1 bg-surface-container border border-outline-variant/40 rounded-2xl p-4 text-on-surface focus:ring-2 focus:ring-primary focus:outline-none transition-all"
                        />
                        <button
                          type="button"
                          onClick={() => {
                            const updatedList = config.hero.rotatorTitles.filter((_: any, i: number) => i !== index);
                            handleTextChange(["hero", "rotatorTitles"], updatedList);
                          }}
                          className="w-14 bg-red-950/40 border border-red-900/50 hover:bg-red-900/80 rounded-2xl flex items-center justify-center text-red-400 transition-all"
                        >
                          <span className="material-symbols-outlined">delete</span>
                        </button>
                      </div>
                    ))}

                    <div className="flex gap-2 mt-4">
                      <input
                        type="text"
                        placeholder="Add new title..."
                        value={newRotatorTitle}
                        onChange={(e) => setNewRotatorTitle(e.target.value)}
                        className="flex-1 bg-surface-container border border-outline-variant/40 rounded-2xl p-4 text-on-surface focus:ring-2 focus:ring-primary focus:outline-none transition-all"
                      />
                      <button
                        type="button"
                        onClick={() => {
                          if (!newRotatorTitle.trim()) return;
                          const updatedList = [...(config.hero.rotatorTitles || []), newRotatorTitle.trim()];
                          handleTextChange(["hero", "rotatorTitles"], updatedList);
                          setNewRotatorTitle("");
                        }}
                        className="px-6 bg-primary text-on-primary hover:opacity-90 rounded-2xl font-bold transition-all text-sm whitespace-nowrap"
                      >
                        Add Title
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* TABS 3: ABOUT & STATS */}
            {activeTab === "about" && (
              <div className="space-y-6">
                <h3 className="text-2xl font-bold text-white mb-4 border-b border-outline-variant/30 pb-2">
                  About Philosophy & Stats
                </h3>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs font-bold text-on-surface-variant uppercase tracking-widest mb-3">Subtitle Label</label>
                    <input
                      required
                      type="text"
                      value={config.about?.subtitle || ""}
                      onChange={(e) => handleTextChange(["about", "subtitle"], e.target.value)}
                      className="w-full bg-surface-container border border-outline-variant/40 rounded-2xl p-4 text-on-surface focus:ring-2 focus:ring-primary focus:outline-none transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-on-surface-variant uppercase tracking-widest mb-3">Section Title</label>
                    <textarea
                      required
                      rows={2}
                      value={config.about?.title || ""}
                      onChange={(e) => handleTextChange(["about", "title"], e.target.value)}
                      className="w-full bg-surface-container border border-outline-variant/40 rounded-2xl p-4 text-on-surface focus:ring-2 focus:ring-primary focus:outline-none transition-all"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-on-surface-variant uppercase tracking-widest mb-3">Philosophy Statement / Description</label>
                  <textarea
                    required
                    rows={4}
                    value={config.about?.description || ""}
                    onChange={(e) => handleTextChange(["about", "description"], e.target.value)}
                    className="w-full bg-surface-container border border-outline-variant/40 rounded-2xl p-4 text-on-surface focus:ring-2 focus:ring-primary focus:outline-none transition-all"
                  />
                </div>

                <div className="border-t border-outline-variant/20 pt-6">
                  <h4 className="text-lg font-bold text-white mb-4">Philosophy Value Cards</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {config.about?.cards?.map((card: any, idx: number) => (
                      <div key={idx} className="p-5 bg-surface-container/60 border border-outline-variant/30 rounded-2xl space-y-4">
                        <p className="text-xs font-extrabold text-primary uppercase">Value Card #{idx + 1}</p>
                        <div>
                          <label className="block text-[10px] font-bold text-on-surface-variant uppercase mb-1">Icon ID (Material Symbol Name)</label>
                          <input
                            required
                            type="text"
                            value={card.icon}
                            onChange={(e) => {
                              const updatedCards = [...config.about.cards];
                              updatedCards[idx] = { ...card, icon: e.target.value };
                              handleTextChange(["about", "cards"], updatedCards);
                            }}
                            className="w-full bg-surface-container border border-outline-variant/40 rounded-xl p-3 text-sm text-on-surface focus:outline-none focus:ring-1 focus:ring-primary"
                          />
                        </div>
                        <div>
                          <label className="block text-[10px] font-bold text-on-surface-variant uppercase mb-1">Title</label>
                          <input
                            required
                            type="text"
                            value={card.title}
                            onChange={(e) => {
                              const updatedCards = [...config.about.cards];
                              updatedCards[idx] = { ...card, title: e.target.value };
                              handleTextChange(["about", "cards"], updatedCards);
                            }}
                            className="w-full bg-surface-container border border-outline-variant/40 rounded-xl p-3 text-sm text-on-surface focus:outline-none focus:ring-1 focus:ring-primary"
                          />
                        </div>
                        <div>
                          <label className="block text-[10px] font-bold text-on-surface-variant uppercase mb-1">Description</label>
                          <textarea
                            required
                            rows={2}
                            value={card.desc}
                            onChange={(e) => {
                              const updatedCards = [...config.about.cards];
                              updatedCards[idx] = { ...card, desc: e.target.value };
                              handleTextChange(["about", "cards"], updatedCards);
                            }}
                            className="w-full bg-surface-container border border-outline-variant/40 rounded-xl p-3 text-sm text-on-surface focus:outline-none focus:ring-1 focus:ring-primary"
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Counters Setup */}
                <div className="border-t border-outline-variant/20 pt-6 space-y-6">
                  <h4 className="text-lg font-bold text-white">Performance Metrics Counters</h4>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {["counter1", "counter2", "counter3", "counter4"].map((cName) => (
                      <div key={cName} className="p-5 bg-surface-container/60 border border-outline-variant/30 rounded-2xl space-y-4">
                        <p className="text-xs font-extrabold text-secondary uppercase">Counter: {cName}</p>
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <label className="block text-[10px] font-bold text-on-surface-variant uppercase mb-1">Target Number</label>
                            <input
                              required
                              type="number"
                              value={config.stats?.[cName]?.target || 0}
                              onChange={(e) => {
                                const updatedCounter = { ...config.stats[cName], target: parseInt(e.target.value) || 0 };
                                handleTextChange(["stats", cName], updatedCounter);
                              }}
                              className="w-full bg-surface-container border border-outline-variant/40 rounded-xl p-3 text-sm text-on-surface focus:outline-none"
                            />
                          </div>
                          <div>
                            <label className="block text-[10px] font-bold text-on-surface-variant uppercase mb-1">Suffix (e.g. +, %)</label>
                            <input
                              type="text"
                              value={config.stats?.[cName]?.suffix || ""}
                              onChange={(e) => {
                                const updatedCounter = { ...config.stats[cName], suffix: e.target.value };
                                handleTextChange(["stats", cName], updatedCounter);
                              }}
                              className="w-full bg-surface-container border border-outline-variant/40 rounded-xl p-3 text-sm text-on-surface focus:outline-none"
                            />
                          </div>
                        </div>
                        <div>
                          <label className="block text-[10px] font-bold text-on-surface-variant uppercase mb-1">Description Label (Use \n for newlines)</label>
                          <textarea
                            required
                            rows={2}
                            value={config.stats?.[cName]?.label || ""}
                            onChange={(e) => {
                              const updatedCounter = { ...config.stats[cName], label: e.target.value };
                              handleTextChange(["stats", cName], updatedCounter);
                            }}
                            className="w-full bg-surface-container border border-outline-variant/40 rounded-xl p-3 text-sm text-on-surface focus:outline-none"
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* TABS 4: SERVICE PILLARS & METRICS */}
            {activeTab === "expertise" && (
              <div className="space-y-6">
                <h3 className="text-2xl font-bold text-white mb-4 border-b border-outline-variant/30 pb-2">
                  Service Pillars & Analytics Metrics
                </h3>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs font-bold text-on-surface-variant uppercase tracking-widest mb-3">Pillars Subtitle</label>
                    <input
                      required
                      type="text"
                      value={config.expertise?.subtitle || ""}
                      onChange={(e) => handleTextChange(["expertise", "subtitle"], e.target.value)}
                      className="w-full bg-surface-container border border-outline-variant/40 rounded-2xl p-4 text-on-surface focus:ring-2 focus:ring-primary"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-on-surface-variant uppercase tracking-widest mb-3">Pillars Section Title</label>
                    <input
                      required
                      type="text"
                      value={config.expertise?.title || ""}
                      onChange={(e) => handleTextChange(["expertise", "title"], e.target.value)}
                      className="w-full bg-surface-container border border-outline-variant/40 rounded-2xl p-4 text-on-surface focus:ring-2 focus:ring-primary"
                    />
                  </div>
                </div>

                {/* Pillars Cards */}
                <div className="border-t border-outline-variant/20 pt-6">
                  <h4 className="text-lg font-bold text-white mb-4">Core HR Pillars (4 items)</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {config.expertise?.pillars?.map((pillar: any, idx: number) => (
                      <div key={idx} className="p-5 bg-surface-container/60 border border-outline-variant/30 rounded-2xl space-y-4">
                        <p className="text-xs font-extrabold text-primary uppercase">Pillar #{idx + 1}</p>
                        <div>
                          <label className="block text-[10px] font-bold text-on-surface-variant uppercase mb-1">Icon ID</label>
                          <input
                            required
                            type="text"
                            value={pillar.icon}
                            onChange={(e) => {
                              const updatedPillars = [...config.expertise.pillars];
                              updatedPillars[idx] = { ...pillar, icon: e.target.value };
                              handleTextChange(["expertise", "pillars"], updatedPillars);
                            }}
                            className="w-full bg-surface-container border border-outline-variant/40 rounded-xl p-3 text-sm text-on-surface"
                          />
                        </div>
                        <div>
                          <label className="block text-[10px] font-bold text-on-surface-variant uppercase mb-1">Title</label>
                          <input
                            required
                            type="text"
                            value={pillar.title}
                            onChange={(e) => {
                              const updatedPillars = [...config.expertise.pillars];
                              updatedPillars[idx] = { ...pillar, title: e.target.value };
                              handleTextChange(["expertise", "pillars"], updatedPillars);
                            }}
                            className="w-full bg-surface-container border border-outline-variant/40 rounded-xl p-3 text-sm text-on-surface"
                          />
                        </div>
                        <div>
                          <label className="block text-[10px] font-bold text-on-surface-variant uppercase mb-1">Description</label>
                          <textarea
                            required
                            rows={2}
                            value={pillar.desc}
                            onChange={(e) => {
                              const updatedPillars = [...config.expertise.pillars];
                              updatedPillars[idx] = { ...pillar, desc: e.target.value };
                              handleTextChange(["expertise", "pillars"], updatedPillars);
                            }}
                            className="w-full bg-surface-container border border-outline-variant/40 rounded-xl p-3 text-sm text-on-surface"
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Metrics */}
                <div className="border-t border-outline-variant/20 pt-6 space-y-6">
                  <h4 className="text-lg font-bold text-white">Analytics Metrics Summary</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-xs font-bold text-on-surface-variant uppercase tracking-widest mb-3">Metrics Subtitle</label>
                      <input
                        required
                        type="text"
                        value={config.metrics?.subtitle || ""}
                        onChange={(e) => handleTextChange(["metrics", "subtitle"], e.target.value)}
                        className="w-full bg-surface-container border border-outline-variant/40 rounded-2xl p-4 text-on-surface"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-on-surface-variant uppercase tracking-widest mb-3">Metrics Section Title</label>
                      <input
                        required
                        type="text"
                        value={config.metrics?.title || ""}
                        onChange={(e) => handleTextChange(["metrics", "title"], e.target.value)}
                        className="w-full bg-surface-container border border-outline-variant/40 rounded-2xl p-4 text-on-surface"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-xs font-bold text-on-surface-variant uppercase tracking-widest mb-3">Offer Acceptance Rate % (Donut value)</label>
                      <input
                        required
                        type="number"
                        min="0"
                        max="100"
                        value={config.metrics?.acceptanceRate || 0}
                        onChange={(e) => handleTextChange(["metrics", "acceptanceRate"], parseInt(e.target.value) || 0)}
                        className="w-full bg-surface-container border border-outline-variant/40 rounded-2xl p-4 text-on-surface"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-on-surface-variant uppercase tracking-widest mb-3">Time to Hire (Days)</label>
                      <input
                        required
                        type="number"
                        min="0"
                        value={config.metrics?.timeToHire || 0}
                        onChange={(e) => handleTextChange(["metrics", "timeToHire"], parseInt(e.target.value) || 0)}
                        className="w-full bg-surface-container border border-outline-variant/40 rounded-2xl p-4 text-on-surface"
                      />
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* TABS 5: PROJECTS & TIMELINE */}
            {activeTab === "projects" && (
              <div className="space-y-6">
                <h3 className="text-2xl font-bold text-white mb-4 border-b border-outline-variant/30 pb-2">
                  Featured Initiatives & Journey Timeline
                </h3>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs font-bold text-on-surface-variant uppercase tracking-widest mb-3">Projects Subtitle</label>
                    <input
                      required
                      type="text"
                      value={config.projects?.subtitle || ""}
                      onChange={(e) => handleTextChange(["projects", "subtitle"], e.target.value)}
                      className="w-full bg-surface-container border border-outline-variant/40 rounded-2xl p-4 text-on-surface focus:ring-2 focus:ring-primary"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-on-surface-variant uppercase tracking-widest mb-3">Projects Title</label>
                    <input
                      required
                      type="text"
                      value={config.projects?.title || ""}
                      onChange={(e) => handleTextChange(["projects", "title"], e.target.value)}
                      className="w-full bg-surface-container border border-outline-variant/40 rounded-2xl p-4 text-on-surface focus:ring-2 focus:ring-primary"
                    />
                  </div>
                </div>

                {/* Projects List */}
                <div className="space-y-6 border-t border-outline-variant/20 pt-6">
                  <div className="flex justify-between items-center">
                    <h4 className="text-lg font-bold text-white">Project Case Studies</h4>
                    <button
                      type="button"
                      onClick={() => {
                        const newList = [...(config.projects.list || []), { title: "New Initiative", desc: "Short description...", tags: ["HR"], image: "" }];
                        handleTextChange(["projects", "list"], newList);
                      }}
                      className="px-4 py-2 bg-primary text-on-primary hover:opacity-90 rounded-xl font-bold text-xs transition-all"
                    >
                      + Add Project
                    </button>
                  </div>

                  <div className="space-y-6">
                    {config.projects?.list?.map((project: any, index: number) => (
                      <div key={index} className="p-5 bg-surface-container/60 border border-outline-variant/30 rounded-2xl space-y-4 relative">
                        <button
                          type="button"
                          onClick={() => {
                            const newList = config.projects.list.filter((_: any, idx: number) => idx !== index);
                            handleTextChange(["projects", "list"], newList);
                          }}
                          className="absolute top-4 right-4 text-red-400 hover:text-red-300 font-bold text-xs flex items-center gap-1 bg-red-950/20 px-3 py-1.5 rounded-lg border border-red-900/30 hover:bg-red-900/50"
                        >
                          <span className="material-symbols-outlined text-sm">delete</span> Delete
                        </button>
                        
                        <p className="text-xs font-extrabold text-secondary uppercase">Project #{index + 1}</p>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div>
                            <label className="block text-[10px] font-bold text-on-surface-variant uppercase mb-1">Title</label>
                            <input
                              required
                              type="text"
                              value={project.title}
                              onChange={(e) => {
                                const newList = [...config.projects.list];
                                newList[index] = { ...project, title: e.target.value };
                                handleTextChange(["projects", "list"], newList);
                              }}
                              className="w-full bg-surface-container border border-outline-variant/40 rounded-xl p-3 text-sm text-on-surface"
                            />
                          </div>
                          <div>
                            <label className="block text-[10px] font-bold text-on-surface-variant uppercase mb-1">Image URL</label>
                            <input
                              required
                              type="text"
                              value={project.image}
                              onChange={(e) => {
                                const newList = [...config.projects.list];
                                newList[index] = { ...project, image: e.target.value };
                                handleTextChange(["projects", "list"], newList);
                              }}
                              className="w-full bg-surface-container border border-outline-variant/40 rounded-xl p-3 text-sm text-on-surface"
                            />
                          </div>
                        </div>

                        <div>
                          <label className="block text-[10px] font-bold text-on-surface-variant uppercase mb-1">Description</label>
                          <textarea
                            required
                            rows={3}
                            value={project.desc}
                            onChange={(e) => {
                              const newList = [...config.projects.list];
                              newList[index] = { ...project, desc: e.target.value };
                              handleTextChange(["projects", "list"], newList);
                            }}
                            className="w-full bg-surface-container border border-outline-variant/40 rounded-xl p-3 text-sm text-on-surface"
                          />
                        </div>

                        <div>
                          <label className="block text-[10px] font-bold text-on-surface-variant uppercase mb-1">Tags (Comma-separated)</label>
                          <input
                            required
                            type="text"
                            value={project.tags?.join(", ") || ""}
                            onChange={(e) => {
                              const tagsArray = e.target.value.split(",").map(t => t.trim()).filter(Boolean);
                              const newList = [...config.projects.list];
                              newList[index] = { ...project, tags: tagsArray };
                              handleTextChange(["projects", "list"], newList);
                            }}
                            className="w-full bg-surface-container border border-outline-variant/40 rounded-xl p-3 text-sm text-on-surface"
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Experience Timeline */}
                <div className="space-y-6 border-t border-outline-variant/20 pt-6">
                  <div className="flex justify-between items-center">
                    <h4 className="text-lg font-bold text-white">Journey Experience Timeline</h4>
                    <button
                      type="button"
                      onClick={() => {
                        const newList = [...(config.experience.list || []), { year: "2026", role: "HR Specialist", company: "Company Name", desc: "Key duties..." }];
                        handleTextChange(["experience", "list"], newList);
                      }}
                      className="px-4 py-2 bg-primary text-on-primary hover:opacity-90 rounded-xl font-bold text-xs transition-all"
                    >
                      + Add Role
                    </button>
                  </div>

                  <div className="space-y-6">
                    {config.experience?.list?.map((item: any, index: number) => (
                      <div key={index} className="p-5 bg-surface-container/60 border border-outline-variant/30 rounded-2xl space-y-4 relative">
                        <button
                          type="button"
                          onClick={() => {
                            const newList = config.experience.list.filter((_: any, idx: number) => idx !== index);
                            handleTextChange(["experience", "list"], newList);
                          }}
                          className="absolute top-4 right-4 text-red-400 hover:text-red-300 font-bold text-xs flex items-center gap-1 bg-red-950/20 px-3 py-1.5 rounded-lg border border-red-900/30 hover:bg-red-900/50"
                        >
                          <span className="material-symbols-outlined text-sm">delete</span> Delete
                        </button>

                        <p className="text-xs font-extrabold text-secondary uppercase">Role Card #{index + 1}</p>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                          <div>
                            <label className="block text-[10px] font-bold text-on-surface-variant uppercase mb-1">Years (e.g. 2020-2023)</label>
                            <input
                              required
                              type="text"
                              value={item.year}
                              onChange={(e) => {
                                const newList = [...config.experience.list];
                                newList[index] = { ...item, year: e.target.value };
                                handleTextChange(["experience", "list"], newList);
                              }}
                              className="w-full bg-surface-container border border-outline-variant/40 rounded-xl p-3 text-sm text-on-surface"
                            />
                          </div>
                          <div>
                            <label className="block text-[10px] font-bold text-on-surface-variant uppercase mb-1">Role Title</label>
                            <input
                              required
                              type="text"
                              value={item.role}
                              onChange={(e) => {
                                const newList = [...config.experience.list];
                                newList[index] = { ...item, role: e.target.value };
                                handleTextChange(["experience", "list"], newList);
                              }}
                              className="w-full bg-surface-container border border-outline-variant/40 rounded-xl p-3 text-sm text-on-surface"
                            />
                          </div>
                          <div>
                            <label className="block text-[10px] font-bold text-on-surface-variant uppercase mb-1">Company Name</label>
                            <input
                              required
                              type="text"
                              value={item.company}
                              onChange={(e) => {
                                const newList = [...config.experience.list];
                                newList[index] = { ...item, company: e.target.value };
                                handleTextChange(["experience", "list"], newList);
                              }}
                              className="w-full bg-surface-container border border-outline-variant/40 rounded-xl p-3 text-sm text-on-surface"
                            />
                          </div>
                        </div>

                        <div>
                          <label className="block text-[10px] font-bold text-on-surface-variant uppercase mb-1">Work Description</label>
                          <textarea
                            required
                            rows={3}
                            value={item.desc}
                            onChange={(e) => {
                              const newList = [...config.experience.list];
                              newList[index] = { ...item, desc: e.target.value };
                              handleTextChange(["experience", "list"], newList);
                            }}
                            className="w-full bg-surface-container border border-outline-variant/40 rounded-xl p-3 text-sm text-on-surface"
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* TABS 6: SKILLS & TESTIMONIAL */}
            {activeTab === "skills" && (
              <div className="space-y-6">
                <h3 className="text-2xl font-bold text-white mb-4 border-b border-outline-variant/30 pb-2">
                  Skills Mastery & Testimonial Card
                </h3>

                <div className="space-y-6">
                  <div className="flex justify-between items-center">
                    <h4 className="text-lg font-bold text-white">Soft Skills List</h4>
                    <button
                      type="button"
                      onClick={() => {
                        const newList = [...(config.skills.softSkills || []), { name: "Communication", value: 90 }];
                        handleTextChange(["skills", "softSkills"], newList);
                      }}
                      className="px-4 py-2 bg-primary text-on-primary hover:opacity-90 rounded-xl font-bold text-xs"
                    >
                      + Add Soft Skill
                    </button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {config.skills?.softSkills?.map((skill: any, index: number) => (
                      <div key={index} className="flex items-center gap-3 bg-surface-container/60 border border-outline-variant/30 p-4 rounded-2xl relative">
                        <div className="flex-1 space-y-2">
                          <input
                            required
                            type="text"
                            value={skill.name}
                            onChange={(e) => {
                              const newList = [...config.skills.softSkills];
                              newList[index] = { ...skill, name: e.target.value };
                              handleTextChange(["skills", "softSkills"], newList);
                            }}
                            placeholder="Skill Name"
                            className="w-full bg-surface-container border border-outline-variant/40 rounded-xl p-2.5 text-xs text-on-surface focus:outline-none"
                          />
                          <div className="flex items-center gap-2">
                            <input
                              required
                              type="range"
                              min="0"
                              max="100"
                              value={skill.value}
                              onChange={(e) => {
                                const newList = [...config.skills.softSkills];
                                newList[index] = { ...skill, value: parseInt(e.target.value) || 0 };
                                handleTextChange(["skills", "softSkills"], newList);
                              }}
                              className="flex-1 cursor-pointer accent-primary"
                            />
                            <span className="text-xs font-extrabold text-primary w-8 text-right">{skill.value}%</span>
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => {
                            const newList = config.skills.softSkills.filter((_: any, idx: number) => idx !== index);
                            handleTextChange(["skills", "softSkills"], newList);
                          }}
                          className="w-10 h-10 bg-red-950/20 hover:bg-red-900/50 border border-red-900/30 rounded-xl flex items-center justify-center text-red-400 transition-all"
                        >
                          <span className="material-symbols-outlined text-sm">delete</span>
                        </button>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Tech Stack List */}
                <div className="space-y-6 border-t border-outline-variant/20 pt-6">
                  <div className="flex justify-between items-center">
                    <h4 className="text-lg font-bold text-white">HR Tech Stack Tools</h4>
                    <button
                      type="button"
                      onClick={() => {
                        const newList = [...(config.skills.techStack || []), { icon: "data_object", name: "New Tool", level: "Expert" }];
                        handleTextChange(["skills", "techStack"], newList);
                      }}
                      className="px-4 py-2 bg-primary text-on-primary hover:opacity-90 rounded-xl font-bold text-xs"
                    >
                      + Add Tool
                    </button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {config.skills?.techStack?.map((tool: any, index: number) => (
                      <div key={index} className="p-4 bg-surface-container/60 border border-outline-variant/30 rounded-2xl space-y-3 relative">
                        <button
                          type="button"
                          onClick={() => {
                            const newList = config.skills.techStack.filter((_: any, idx: number) => idx !== index);
                            handleTextChange(["skills", "techStack"], newList);
                          }}
                          className="absolute top-4 right-4 text-red-400 hover:text-red-300 font-semibold text-xs"
                        >
                          Remove
                        </button>
                        <p className="text-[10px] font-bold text-primary uppercase">Tool #{index + 1}</p>
                        <div className="grid grid-cols-3 gap-3">
                          <div>
                            <label className="block text-[8px] font-bold text-on-surface-variant uppercase mb-1">Icon ID</label>
                            <input
                              required
                              type="text"
                              value={tool.icon}
                              onChange={(e) => {
                                const newList = [...config.skills.techStack];
                                newList[index] = { ...tool, icon: e.target.value };
                                handleTextChange(["skills", "techStack"], newList);
                              }}
                              className="w-full bg-surface-container border border-outline-variant/40 rounded-xl p-2.5 text-xs text-on-surface"
                            />
                          </div>
                          <div>
                            <label className="block text-[8px] font-bold text-on-surface-variant uppercase mb-1">Tool Name</label>
                            <input
                              required
                              type="text"
                              value={tool.name}
                              onChange={(e) => {
                                const newList = [...config.skills.techStack];
                                newList[index] = { ...tool, name: e.target.value };
                                handleTextChange(["skills", "techStack"], newList);
                              }}
                              className="w-full bg-surface-container border border-outline-variant/40 rounded-xl p-2.5 text-xs text-on-surface"
                            />
                          </div>
                          <div>
                            <label className="block text-[8px] font-bold text-on-surface-variant uppercase mb-1">Expertise (e.g. Master)</label>
                            <input
                              required
                              type="text"
                              value={tool.level}
                              onChange={(e) => {
                                const newList = [...config.skills.techStack];
                                newList[index] = { ...tool, level: e.target.value };
                                handleTextChange(["skills", "techStack"], newList);
                              }}
                              className="w-full bg-surface-container border border-outline-variant/40 rounded-xl p-2.5 text-xs text-on-surface"
                            />
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Testimonial */}
                <div className="border-t border-outline-variant/20 pt-6 space-y-4">
                  <h4 className="text-lg font-bold text-white">Client Recommendation / Testimonial</h4>
                  <div>
                    <label className="block text-xs font-bold text-on-surface-variant uppercase tracking-widest mb-3">Recommendation Quote</label>
                    <textarea
                      required
                      rows={4}
                      value={config.testimonial?.quote || ""}
                      onChange={(e) => handleTextChange(["testimonial", "quote"], e.target.value)}
                      className="w-full bg-surface-container border border-outline-variant/40 rounded-2xl p-4 text-on-surface"
                    />
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-xs font-bold text-on-surface-variant uppercase tracking-widest mb-3">Author Name</label>
                      <input
                        required
                        type="text"
                        value={config.testimonial?.author || ""}
                        onChange={(e) => handleTextChange(["testimonial", "author"], e.target.value)}
                        className="w-full bg-surface-container border border-outline-variant/40 rounded-2xl p-4 text-on-surface"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-on-surface-variant uppercase tracking-widest mb-3">Author Title (e.g. CEO)</label>
                      <input
                        required
                        type="text"
                        value={config.testimonial?.authorRole || ""}
                        onChange={(e) => handleTextChange(["testimonial", "authorRole"], e.target.value)}
                        className="w-full bg-surface-container border border-outline-variant/40 rounded-2xl p-4 text-on-surface"
                      />
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* TABS 7: CONTACT INFO */}
            {activeTab === "contact" && (
              <div className="space-y-6">
                <h3 className="text-2xl font-bold text-white mb-4 border-b border-outline-variant/30 pb-2">
                  Contact Call To Action
                </h3>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs font-bold text-on-surface-variant uppercase tracking-widest mb-3">Contact Heading Line 1</label>
                    <input
                      required
                      type="text"
                      value={config.contact?.titleLine1 || ""}
                      onChange={(e) => handleTextChange(["contact", "titleLine1"], e.target.value)}
                      className="w-full bg-surface-container border border-outline-variant/40 rounded-2xl p-4 text-on-surface focus:ring-2 focus:ring-primary"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-on-surface-variant uppercase tracking-widest mb-3">Contact Heading Line 2 (Gradient text)</label>
                    <input
                      required
                      type="text"
                      value={config.contact?.titleLine2 || ""}
                      onChange={(e) => handleTextChange(["contact", "titleLine2"], e.target.value)}
                      className="w-full bg-surface-container border border-outline-variant/40 rounded-2xl p-4 text-on-surface focus:ring-2 focus:ring-primary"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-on-surface-variant uppercase tracking-widest mb-3">Contact Tagline / Description</label>
                  <textarea
                    required
                    rows={3}
                    value={config.contact?.description || ""}
                    onChange={(e) => handleTextChange(["contact", "description"], e.target.value)}
                    className="w-full bg-surface-container border border-outline-variant/40 rounded-2xl p-4 text-on-surface focus:ring-2 focus:ring-primary"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs font-bold text-on-surface-variant uppercase tracking-widest mb-3">Direct Contact Email</label>
                    <input
                      required
                      type="email"
                      value={config.contact?.email || ""}
                      onChange={(e) => handleTextChange(["contact", "email"], e.target.value)}
                      className="w-full bg-surface-container border border-outline-variant/40 rounded-2xl p-4 text-on-surface"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-on-surface-variant uppercase tracking-widest mb-3">Direct Contact Phone</label>
                    <input
                      required
                      type="text"
                      value={config.contact?.phone || ""}
                      onChange={(e) => handleTextChange(["contact", "phone"], e.target.value)}
                      className="w-full bg-surface-container border border-outline-variant/40 rounded-2xl p-4 text-on-surface"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Form Save Action Bar */}
            <div className="border-t border-outline-variant/20 pt-6 flex flex-col sm:flex-row justify-between items-center gap-4">
              <div>
                {saveStatus === "success" && (
                  <p className="text-secondary text-sm font-bold flex items-center gap-1.5">
                    <span className="material-symbols-outlined text-base">check_circle</span> Portfolio updated successfully!
                  </p>
                )}
                {saveStatus === "error" && (
                  <p className="text-red-400 text-sm font-bold flex items-center gap-1.5">
                    <span className="material-symbols-outlined text-base">error</span> Failed to save. Verify env parameters are set.
                  </p>
                )}
              </div>
              
              <button
                type="submit"
                disabled={saving}
                className="w-full sm:w-auto px-8 py-4 bg-gradient-primary text-on-primary hover:scale-105 rounded-xl font-extrabold transition-all shadow-xl shadow-primary/10 flex items-center justify-center gap-2 disabled:opacity-50"
              >
                {saving ? (
                  <>
                    <div className="w-5 h-5 border-2 border-on-primary border-t-transparent rounded-full animate-spin" />
                    Saving config...
                  </>
                ) : (
                  <>
                    <span className="material-symbols-outlined">save</span> Save Configuration
                  </>
                )}
              </button>
            </div>

          </form>
        </div>
      </div>
    </div>
  );
}
