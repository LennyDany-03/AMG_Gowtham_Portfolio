import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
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
    rotatorTitles: ["Talent Acquisition Specialist", "People Ops Strategist", "Culture Architect", "HR Executive"],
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
      { title: "HRMS Implementation", desc: "Revolutionized global payroll and employee lifecycle management for a workforce of 2,500 across 3 continents.", tags: ["Tech Scale", "HRMS"], image: "https://lh3.googleusercontent.com/aida-public/AB6AXuB7dBKp-XM_trCjcZEfniZWTDAsQkYuMOYktzopcKiGzAQfAhYOaKGbOsOqdesQtFtpWg-nDf16a6JkG3kqVatYjI3BzEndnQ3xpiomwnjaL0O6ZPzXGX3JrtWTj5q_5xbuml-PGPEmhLIzkB1lxzCGEG__HWQjVSd95Ju62VYzS5fDA6xLTS5ZoMMft3WRvig-2foNCidL-dVJS1QiRPZd6YJ5jHqXrJnEaBFxB8ds-Gqufk0qyzNqonBGHYsm8DhZzW_IYAGCdQ" },
      { title: "Campus Recruitment Drive", desc: "Onboarded 150+ high-potential freshers through a gamified assessment and pan-national university tour.", tags: ["Campus", "Pipeline"], image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAaLCxF9ebwKVcszdCQLWYw1PrPs7uC9YQBWEYs2CsdmM4OnOy0LuqsE7MI4FcFgekNCy_iJekAdvdS6BitGqrSbU_luqx3vLmpkDZYydNJtF8IlJl5JWOyUqURZdQw2SL1DrTavc_NRVjbgdU1-jZX5joSVqIwRv6RJPxab5MtbSpe1v4YKUrb23dB4yLS27WYcueDwSkVlEAs1O0ztDe-y2axAeInIGRnho73wIgapT5cY4DHhMahoqeoTvpizTO4BWliNiEi9w" }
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

export async function GET() {
  try {
    const { data, error } = await supabase
      .from("portfolio_config")
      .select("data")
      .eq("id", "default")
      .single();

    if (error || !data) {
      // Seed default portfolio data if table is empty
      const { error: insertError } = await supabase
        .from("portfolio_config")
        .upsert({ id: "default", data: DEFAULT_PORTFOLIO });

      if (insertError) {
        console.error("Failed to seed default portfolio:", insertError);
      }
      return NextResponse.json(DEFAULT_PORTFOLIO);
    }

    return NextResponse.json(data.data);
  } catch (err) {
    console.error("Portfolio GET Error:", err);
    return NextResponse.json(DEFAULT_PORTFOLIO);
  }
}

export async function POST(request: Request) {
  try {
    const contentType = request.headers.get("content-type") || "";

    let finalConfig: any = null;

    if (contentType.includes("multipart/form-data")) {
      const formData = await request.formData();
      const configStr = formData.get("config") as string;
      finalConfig = JSON.parse(configStr);

      const resumeFile = formData.get("resume") as File | null;

      if (resumeFile && resumeFile.size > 0) {
        const fileExt = resumeFile.name.split(".").pop();
        const fileName = `resume_${Date.now()}.${fileExt}`;
        const fileBuffer = Buffer.from(await resumeFile.arrayBuffer());

        const { error: uploadError } = await supabase.storage
          .from("resumes")
          .upload(fileName, fileBuffer, {
            contentType: resumeFile.type,
            cacheControl: "3600",
            upsert: true,
          });

        if (uploadError) {
          console.error("Failed to upload resume to storage:", uploadError);
          return NextResponse.json({ error: "Failed to upload resume" }, { status: 500 });
        }

        const { data: urlData } = supabase.storage
          .from("resumes")
          .getPublicUrl(fileName);

        if (urlData?.publicUrl) {
          if (!finalConfig.resume) {
            finalConfig.resume = {};
          }
          finalConfig.resume.url = urlData.publicUrl;
        }
      }
    } else {
      finalConfig = await request.json();
    }

    if (!finalConfig) {
      return NextResponse.json({ error: "Invalid configuration body" }, { status: 400 });
    }

    const { error } = await supabase
      .from("portfolio_config")
      .upsert({ id: "default", data: finalConfig, updated_at: new Date().toISOString() });

    if (error) {
      console.error("Failed to save portfolio config:", error);
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    revalidatePath("/", "layout");

    return NextResponse.json({ success: true, config: finalConfig });
  } catch (err: any) {
    console.error("Portfolio POST Error:", err);
    return NextResponse.json({ error: err.message || "Internal Server Error" }, { status: 500 });
  }
}
