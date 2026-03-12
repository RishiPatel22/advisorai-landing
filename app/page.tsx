"use client";

import React, { useEffect, useRef, useState } from "react";

const sections = {
  hero: "hero",
  problem: "problem",
  solution: "solution",
  demo: "demo",
  targetUsers: "target-users",
  stats: "stats",
  cta: "cta"
} as const;

function FadeInSection({
  children,
  className = ""
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (!ref.current) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );

    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ease-out transform ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
      } ${className}`}
    >
      {children}
    </div>
  );
}

export default function AdvisorAIPage() {
  const handleScrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-950 to-slate-950 text-slate-50 scroll-smooth">
      {/* Background accent */}
      <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute -top-40 right-[-10%] h-80 w-80 rounded-full bg-blue-500/10 blur-3xl" />
        <div className="absolute top-80 left-[-10%] h-96 w-96 rounded-full bg-cyan-500/10 blur-3xl" />
      </div>

      {/* Page container */}
      <div className="mx-auto flex min-h-screen max-w-6xl flex-col px-4 sm:px-6 lg:px-8">
        {/* Nav */}
        <header className="sticky top-0 z-30 border-b border-slate-800/70 bg-slate-950/85 backdrop-blur-md">
          <div className="mx-auto flex max-w-6xl items-center justify-between py-4">
            <div
              className="flex cursor-pointer items-center gap-2"
              onClick={() => handleScrollTo(sections.hero)}
            >
              <div className="flex h-9 w-9 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-500 to-cyan-400 shadow-lg shadow-blue-500/40">
                <span className="text-sm font-semibold text-white">AI</span>
              </div>
              <div className="flex flex-col leading-tight">
                <span className="text-sm font-semibold tracking-tight text-slate-50">
                  AdvisorAI
                </span>
                <span className="text-[11px] text-slate-400">
                  Academic advising, reimagined.
                </span>
              </div>
            </div>

            <nav className="hidden items-center gap-6 text-sm text-slate-300 md:flex">
              <button
                onClick={() => handleScrollTo(sections.problem)}
                className="transition-colors hover:text-white"
              >
                Problem
              </button>
              <button
                onClick={() => handleScrollTo(sections.solution)}
                className="transition-colors hover:text-white"
              >
                Solution
              </button>
              <button
                onClick={() => handleScrollTo(sections.demo)}
                className="transition-colors hover:text-white"
              >
                Demo
              </button>
              <button
                onClick={() => handleScrollTo(sections.targetUsers)}
                className="transition-colors hover:text-white"
              >
                Who it&apos;s for
              </button>
              <button
                onClick={() => handleScrollTo(sections.cta)}
                className="rounded-full border border-slate-600/80 px-4 py-1.5 text-xs font-medium text-slate-100 shadow-sm shadow-slate-900/60 transition hover:border-blue-400 hover:bg-blue-500/10"
              >
                Try AdvisorAI
              </button>
            </nav>
          </div>
        </header>

        <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col gap-20 py-10 sm:py-14 lg:py-16">
          {/* HERO */}
          <section
            id={sections.hero}
            className="grid gap-10 md:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] md:items-center"
          >
            <FadeInSection className="space-y-8">
              <div className="inline-flex items-center gap-2 rounded-full border border-blue-500/30 bg-blue-950/40 px-3 py-1 text-xs text-blue-100 shadow-sm shadow-blue-900/60">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                <span className="font-medium tracking-tight">
                  AI-powered academic advising, 24/7
                </span>
              </div>

              <div className="space-y-4">
                <h1 className="text-balance text-3xl font-semibold tracking-tight text-slate-50 sm:text-4xl lg:text-[2.7rem]">
                  AdvisorAI — Your 24/7 Academic Advisor
                </h1>
                <p className="max-w-xl text-balance text-sm leading-relaxed text-slate-300 sm:text-base">
                  AI-powered guidance that helps students choose the right
                  courses, stay on track for graduation, and avoid missed
                  deadlines. AdvisorAI makes expert-level advising accessible to
                  every student, whenever they need it.
                </p>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                <button
                  onClick={() => handleScrollTo(sections.demo)}
                  className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-blue-500 to-cyan-400 px-6 py-2.5 text-sm font-semibold text-white shadow-lg shadow-blue-600/40 transition hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
                >
                  Try AdvisorAI
                  <span className="ml-2 text-xs">→</span>
                </button>
                <button
                  onClick={() => handleScrollTo(sections.solution)}
                  className="inline-flex items-center justify-center rounded-full border border-slate-700 bg-slate-900/60 px-5 py-2.5 text-sm font-medium text-slate-100 shadow-sm shadow-slate-900/80 transition hover:border-slate-500 hover:bg-slate-900"
                >
                  Learn More
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-4 text-[11px] text-slate-400">
                <div className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-blue-400" />
                  <span>Designed for universities &amp; colleges</span>
                </div>
                <span className="hidden h-3 w-px bg-slate-700 sm:inline-block" />
                <span>Secure • FERPA-conscious • White-label ready</span>
              </div>
            </FadeInSection>

            {/* Hero Illustration */}
            <FadeInSection className="md:pl-6">
              <div className="relative">
                <div className="absolute -left-6 -top-6 h-16 w-16 rounded-3xl border border-blue-500/30 bg-blue-500/10 blur-xl" />
                <div className="absolute -right-4 -bottom-8 h-24 w-24 rounded-full bg-cyan-500/10 blur-2xl" />

                <div className="relative rounded-3xl border border-slate-800/80 bg-gradient-to-b from-slate-900/90 to-slate-950/90 p-5 shadow-2xl shadow-slate-950/80 backdrop-blur">
                  <div className="mb-4 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="flex h-8 w-8 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-500 to-cyan-400 text-xs font-semibold text-white shadow-md shadow-blue-600/40">
                        AI
                      </div>
                      <div className="flex flex-col">
                        <span className="text-xs font-medium text-slate-100">
                          AdvisorAI Assistant
                        </span>
                        <span className="text-[10px] text-slate-400">
                          Always-on academic support
                        </span>
                      </div>
                    </div>
                    <span className="rounded-full bg-emerald-500/15 px-2 py-0.5 text-[10px] font-medium text-emerald-300">
                      Online
                    </span>
                  </div>

                  <div className="space-y-3 text-[11px] leading-relaxed">
                    <div className="flex justify-end">
                      <div className="max-w-xs rounded-2xl rounded-br-sm bg-blue-500/15 px-3 py-2 text-right text-slate-100 shadow-sm shadow-blue-900/60">
                        I&apos;m a CS sophomore. What courses should I take
                        next semester?
                      </div>
                    </div>
                    <div className="flex items-start gap-2">
                      <div className="mt-1 h-5 w-5 rounded-full bg-gradient-to-br from-blue-500 to-cyan-400 shadow shadow-blue-600/40" />
                      <div className="max-w-xs rounded-2xl rounded-tl-sm bg-slate-900/90 px-3 py-2 text-slate-100 shadow-sm shadow-slate-950/80">
                        Great question. Based on a typical CS degree path,
                        you&apos;ll likely want to prioritize core theory and
                        systems courses next semester.
                        <div className="mt-1.5 text-[10px] text-slate-300">
                          Example plan:
                          <ul className="mt-1 list-disc pl-3">
                            <li>Data Structures</li>
                            <li>Discrete Mathematics</li>
                            <li>Computer Organization</li>
                            <li>General education / elective as needed</li>
                          </ul>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="mt-4 flex items-center gap-2 rounded-2xl border border-slate-800 bg-slate-900/90 px-3 py-1.5 text-xs text-slate-400">
                    <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-blue-500/15 text-[10px] text-blue-300">
                      ⌘K
                    </span>
                    <span className="truncate">
                      Ask about &quot;CS graduation requirements at my
                      university&quot;
                    </span>
                  </div>
                </div>
              </div>
            </FadeInSection>
          </section>

          {/* PROBLEM */}
          <section id={sections.problem} className="space-y-6">
            <FadeInSection>
              <h2 className="text-xl font-semibold tracking-tight text-slate-50 sm:text-2xl">
                The Advising Problem
              </h2>
              <p className="max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
                Academic advising is stretched thin. Advisors want to support
                every student, but capacity, scheduling, and complexity make it
                hard to deliver timely, personalized guidance when it matters
                most.
              </p>
            </FadeInSection>

            <FadeInSection className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {[
                {
                  title: "Overloaded advisors",
                  text: "Advisors often manage 400–600 students, leaving little time for proactive planning."
                },
                {
                  title: "Complex requirements",
                  text: "Students struggle to interpret degree requirements, prerequisites, and policy fine print."
                },
                {
                  title: "Costly missed deadlines",
                  text: "Missed add/drop dates and graduation checkpoints can delay graduation and increase costs."
                },
                {
                  title: "Limited access",
                  text: "Advising appointments book up quickly, and many students avoid scheduling due to availability or intimidation."
                }
              ].map((item) => (
                <div
                  key={item.title}
                  className="flex flex-col rounded-2xl border border-slate-800/90 bg-slate-950/60 p-4 shadow-md shadow-slate-950/60"
                >
                  <h3 className="mb-2 text-sm font-semibold text-slate-100">
                    {item.title}
                  </h3>
                  <p className="text-xs leading-relaxed text-slate-300">
                    {item.text}
                  </p>
                </div>
              ))}
            </FadeInSection>
          </section>

          {/* SOLUTION */}
          <section id={sections.solution} className="space-y-6">
            <FadeInSection>
              <h2 className="text-xl font-semibold tracking-tight text-slate-50 sm:text-2xl">
                How AdvisorAI Helps
              </h2>
              <p className="max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
                AdvisorAI complements human advisors with an always-on,
                policy-aware assistant that answers questions instantly, plans
                courses intelligently, and surfaces risk before it&apos;s too
                late.
              </p>
            </FadeInSection>

            <FadeInSection className="grid gap-5 md:grid-cols-2">
              {[
                {
                  title: "24/7 AI Academic Guidance",
                  desc: "Students can ask questions about courses, policies, and deadlines anytime, from any device.",
                  badge: "Student experience"
                },
                {
                  title: "Personalized Degree Roadmaps",
                  desc: "AI suggests the best courses to take each semester based on requirements, progress, and load.",
                  badge: "Smart planning"
                },
                {
                  title: "Deadline Alerts",
                  desc: "Automatic reminders for add/drop, withdrawal, registration, and graduation checkpoints.",
                  badge: "Proactive nudges"
                },
                {
                  title: "Advisor Analytics",
                  desc: "Helps universities identify at-risk students early with insight into usage, confusion patterns, and missed milestones.",
                  badge: "Institutional insights"
                }
              ].map((card) => (
                <div
                  key={card.title}
                  className="group flex flex-col justify-between rounded-2xl border border-slate-800/90 bg-gradient-to-b from-slate-950 via-slate-950/90 to-slate-950/80 p-4 shadow-md shadow-slate-950/70 transition hover:border-blue-500/60 hover:shadow-blue-900/40"
                >
                  <div>
                    <div className="mb-3 inline-flex items-center gap-1.5 rounded-full border border-slate-800 bg-slate-900/80 px-2 py-1 text-[10px] text-slate-300 group-hover:border-blue-500/50 group-hover:bg-blue-950/60 group-hover:text-blue-100">
                      <span className="h-1 w-1 rounded-full bg-blue-400" />
                      <span>{card.badge}</span>
                    </div>
                    <h3 className="mb-1.5 text-sm font-semibold text-slate-100">
                      {card.title}
                    </h3>
                    <p className="text-xs leading-relaxed text-slate-300">
                      {card.desc}
                    </p>
                  </div>
                  <div className="mt-3 text-[11px] text-blue-300/90 opacity-0 transition group-hover:opacity-100">
                    See it in action in the demo below.
                  </div>
                </div>
              ))}
            </FadeInSection>
          </section>

          {/* PRODUCT DEMO */}
          <section id={sections.demo} className="space-y-6">
            <FadeInSection>
              <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <h2 className="text-xl font-semibold tracking-tight text-slate-50 sm:text-2xl">
                    Ask AdvisorAI
                  </h2>
                  <p className="max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
                    Try a simple, static demo of the AdvisorAI chat experience.
                    In production, this becomes a fully interactive advising
                    assistant integrated with your institution&apos;s policies
                    and degree data.
                  </p>
                </div>
                <button
                  onClick={() => handleScrollTo(sections.cta)}
                  className="inline-flex items-center justify-center rounded-full border border-blue-500/60 bg-blue-600/15 px-4 py-1.5 text-xs font-medium text-blue-100 shadow-sm shadow-blue-900/70 transition hover:bg-blue-600/25"
                >
                  Talk to us about pilots
                </button>
              </div>
            </FadeInSection>

            <FadeInSection className="grid gap-8 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.9fr)] lg:items-start">
              {/* Chat mockup */}
              <div className="relative">
                <div className="absolute -left-5 -top-6 h-8 w-16 rounded-full bg-gradient-to-r from-blue-500/30 to-cyan-400/20 blur-md" />
                <div className="absolute -right-8 bottom-8 hidden h-10 w-24 rounded-full bg-gradient-to-r from-slate-700/50 to-transparent blur-lg sm:block" />

                <div className="relative overflow-hidden rounded-3xl border border-slate-800/90 bg-gradient-to-b from-slate-900/95 via-slate-950/95 to-slate-950 shadow-2xl shadow-black/70">
                  <div className="flex items-center justify-between border-b border-slate-800/80 bg-slate-950/70 px-4 py-3">
                    <div className="flex items-center gap-2">
                      <div className="flex h-7 w-7 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-500 to-cyan-400 text-[11px] font-semibold text-white shadow shadow-blue-700/50">
                        AI
                      </div>
                      <div className="flex flex-col">
                        <span className="text-xs font-medium text-slate-100">
                          AdvisorAI Demo
                        </span>
                        <span className="text-[10px] text-slate-400">
                          Static preview • No data stored
                        </span>
                      </div>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                      <span className="text-[10px] text-emerald-300">
                        Live
                      </span>
                    </div>
                  </div>

                  <div className="space-y-3 px-4 py-4 text-[11px] leading-relaxed sm:px-5 sm:py-5">
                    <div className="flex justify-end">
                      <div className="max-w-xs rounded-2xl rounded-br-sm bg-blue-500/15 px-3 py-2 text-right text-slate-100 shadow-sm shadow-blue-900/60">
                        What courses should I take next semester for Computer
                        Science?
                        <div className="mt-1 text-[10px] text-slate-300">
                          Student • Sophomore • CS major
                        </div>
                      </div>
                    </div>

                    <div className="flex items-start gap-2">
                      <div className="mt-1 flex h-6 w-6 items-center justify-center rounded-full bg-gradient-to-br from-blue-500 to-cyan-400 text-[9px] font-semibold text-white shadow shadow-blue-700/60">
                        AI
                      </div>
                      <div className="max-w-xs rounded-2xl rounded-tl-sm bg-slate-900/90 px-3 py-2 text-slate-100 shadow-sm shadow-slate-950/80">
                        Based on typical CS degree progress, consider focusing
                        on core data structures, math, and systems courses next
                        semester.
                        <div className="mt-1.5 text-[10px] text-slate-200">
                          A common next-semester plan includes:
                          <ul className="mt-1 list-disc pl-3">
                            <li>Data Structures</li>
                            <li>Discrete Mathematics</li>
                            <li>Computer Organization / Architecture</li>
                            <li>An additional general education or elective</li>
                          </ul>
                          <p className="mt-1.5">
                            I can also adjust this based on your completed
                            credits, transfer work, and target graduation date.
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="mt-2 flex items-center gap-1 text-[10px] text-slate-400">
                      <span className="h-1 w-1 rounded-full bg-blue-400" />
                      <span>
                        Demo only. Real deployments use your catalog &amp;
                        policies.
                      </span>
                    </div>
                  </div>

                  <div className="border-t border-slate-800/80 bg-slate-950/90 px-4 py-2.5 text-xs text-slate-400">
                    <div className="flex items-center gap-2">
                      <div className="flex-1 rounded-full border border-slate-800 bg-slate-950/90 px-3 py-1.5 text-[11px] text-slate-500">
                        Type your question about courses, requirements, or
                        deadlines...
                      </div>
                      <button className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-500/90 text-[12px] text-white shadow shadow-blue-700/60">
                        ↩
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Demo explanation */}
              <div className="space-y-4">
                <FadeInSection>
                  <h3 className="text-sm font-semibold text-slate-100 sm:text-base">
                    What a real AdvisorAI deployment unlocks
                  </h3>
                  <p className="text-xs leading-relaxed text-slate-300 sm:text-sm">
                    In production, AdvisorAI connects to your degree audit
                    system, course catalog, and advising policies. That means
                    every answer is grounded in your institution&apos;s actual
                    rules—not generic advice.
                  </p>
                </FadeInSection>
                <FadeInSection className="grid gap-3 text-[11px] text-slate-300 sm:text-xs">
                  <div className="rounded-2xl border border-slate-800 bg-slate-950/70 p-3">
                    <span className="text-[10px] font-semibold uppercase tracking-wide text-slate-400">
                      For students
                    </span>
                    <ul className="mt-1.5 list-disc pl-4">
                      <li>Ask natural-language questions about degree paths</li>
                      <li>Simulate “what if I change majors?” scenarios</li>
                      <li>Get course load recommendations by semester</li>
                      <li>Receive proactive reminders before key deadlines</li>
                    </ul>
                  </div>
                  <div className="rounded-2xl border border-slate-800 bg-slate-950/70 p-3">
                    <span className="text-[10px] font-semibold uppercase tracking-wide text-slate-400">
                      For advisors &amp; universities
                    </span>
                    <ul className="mt-1.5 list-disc pl-4">
                      <li>
                        Offload routine questions so advisors can focus on
                        deeper conversations
                      </li>
                      <li>
                        Spot patterns where students are consistently confused
                      </li>
                      <li>
                        Identify at-risk students earlier via interaction data
                      </li>
                    </ul>
                  </div>
                </FadeInSection>
              </div>
            </FadeInSection>
          </section>

          {/* TARGET USERS */}
          <section id={sections.targetUsers} className="space-y-6">
            <FadeInSection>
              <h2 className="text-xl font-semibold tracking-tight text-slate-50 sm:text-2xl">
                Built for students and universities
              </h2>
              <p className="max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
                AdvisorAI supports both sides of the advising relationship:
                students get instant clarity; institutions get scalable,
                data-informed support.
              </p>
            </FadeInSection>

            <FadeInSection className="grid gap-5 md:grid-cols-2">
              {/* Students */}
              <div className="relative overflow-hidden rounded-3xl border border-slate-800/90 bg-gradient-to-b from-slate-900 via-slate-950 to-slate-950 p-5 shadow-xl shadow-black/70">
                <div className="absolute -top-10 right-0 h-24 w-24 rounded-full bg-blue-500/15 blur-2xl" />
                <div className="relative space-y-3">
                  <div className="inline-flex items-center gap-2 rounded-full bg-blue-500/15 px-3 py-1 text-xs text-blue-100">
                    <span className="h-1.5 w-1.5 rounded-full bg-blue-400" />
                    <span>For Students</span>
                  </div>
                  <h3 className="text-sm font-semibold text-slate-50 sm:text-base">
                    Students
                  </h3>
                  <ul className="space-y-1.5 text-sm text-slate-200">
                    <li className="flex items-start gap-2 text-xs sm:text-sm">
                      <span className="mt-[6px] h-1.5 w-1.5 rounded-full bg-emerald-400" />
                      <span>Instant answers to academic questions</span>
                    </li>
                    <li className="flex items-start gap-2 text-xs sm:text-sm">
                      <span className="mt-[6px] h-1.5 w-1.5 rounded-full bg-emerald-400" />
                      <span>Course planning help for every semester</span>
                    </li>
                    <li className="flex items-start gap-2 text-xs sm:text-sm">
                      <span className="mt-[6px] h-1.5 w-1.5 rounded-full bg-emerald-400" />
                      <span>Deadline reminders so nothing slips through</span>
                    </li>
                  </ul>
                </div>
              </div>

              {/* Universities */}
              <div className="relative overflow-hidden rounded-3xl border border-slate-800/90 bg-gradient-to-b from-slate-900 via-slate-950 to-slate-950 p-5 shadow-xl shadow-black/70">
                <div className="absolute -bottom-10 left-0 h-24 w-24 rounded-full bg-cyan-500/15 blur-2xl" />
                <div className="relative space-y-3">
                  <div className="inline-flex items-center gap-2 rounded-full bg-cyan-500/15 px-3 py-1 text-xs text-cyan-100">
                    <span className="h-1.5 w-1.5 rounded-full bg-cyan-400" />
                    <span>For Universities</span>
                  </div>
                  <h3 className="text-sm font-semibold text-slate-50 sm:text-base">
                    Universities
                  </h3>
                  <ul className="space-y-1.5 text-sm text-slate-200">
                    <li className="flex items-start gap-2 text-xs sm:text-sm">
                      <span className="mt-[6px] h-1.5 w-1.5 rounded-full bg-sky-400" />
                      <span>Reduced advisor workload on routine questions</span>
                    </li>
                    <li className="flex items-start gap-2 text-xs sm:text-sm">
                      <span className="mt-[6px] h-1.5 w-1.5 rounded-full bg-sky-400" />
                      <span>Better student outcomes through timely guidance</span>
                    </li>
                    <li className="flex items-start gap-2 text-xs sm:text-sm">
                      <span className="mt-[6px] h-1.5 w-1.5 rounded-full bg-sky-400" />
                      <span>Increased retention rates with early risk signals</span>
                    </li>
                  </ul>
                </div>
              </div>
            </FadeInSection>
          </section>

          {/* SOCIAL PROOF / STATISTICS */}
          <section id={sections.stats} className="space-y-6">
            <FadeInSection>
              <h2 className="text-xl font-semibold tracking-tight text-slate-50 sm:text-2xl">
                Why this matters
              </h2>
              <p className="max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
                Behind every missed requirement or delayed graduation is a
                student who lacked timely, clear guidance. The data shows how
                common these challenges are.
              </p>
            </FadeInSection>

            <FadeInSection className="grid gap-5 md:grid-cols-2">
              <div className="relative overflow-hidden rounded-3xl border border-slate-800/90 bg-gradient-to-b from-blue-950/70 via-slate-950 to-slate-950 p-5 shadow-xl shadow-black/70">
                <div className="absolute -right-8 -top-10 h-28 w-28 rounded-full bg-blue-500/20 blur-2xl" />
                <div className="relative flex flex-col gap-3">
                  <span className="text-[11px] font-medium uppercase tracking-wide text-blue-200/80">
                    Course inefficiency
                  </span>
                  <div className="flex items-baseline gap-2">
                    <span className="text-4xl font-semibold text-slate-50 sm:text-5xl">
                      67%
                    </span>
                    <span className="text-xs text-slate-300 sm:text-sm">
                      of students take at least one unnecessary course.
                    </span>
                  </div>
                  <p className="text-xs leading-relaxed text-slate-300 sm:text-sm">
                    AdvisorAI helps students understand which courses advance
                    their degree—and which don&apos;t—before they register.
                  </p>
                </div>
              </div>

              <div className="relative overflow-hidden rounded-3xl border border-slate-800/90 bg-gradient-to-b from-slate-900 via-slate-950 to-slate-950 p-5 shadow-xl shadow-black/70">
                <div className="absolute -left-8 -bottom-10 h-28 w-28 rounded-full bg-cyan-500/20 blur-2xl" />
                <div className="relative flex flex-col gap-3">
                  <span className="text-[11px] font-medium uppercase tracking-wide text-cyan-200/80">
                    Access barriers
                  </span>
                  <div className="flex items-baseline gap-2">
                    <span className="text-4xl font-semibold text-slate-50 sm:text-5xl">
                      39%
                    </span>
                    <span className="text-xs text-slate-300 sm:text-sm">
                      avoid scheduling advising due to availability or
                      intimidation.
                    </span>
                  </div>
                  <p className="text-xs leading-relaxed text-slate-300 sm:text-sm">
                    AdvisorAI lowers the barrier to asking questions by being
                    available any time, without appointments or judgment.
                  </p>
                </div>
              </div>
            </FadeInSection>
          </section>

          {/* CTA */}
          <section id={sections.cta} className="pb-4">
            <FadeInSection className="overflow-hidden rounded-3xl border border-blue-500/30 bg-gradient-to-r from-blue-600/20 via-blue-500/15 to-cyan-500/15 p-6 shadow-xl shadow-blue-900/60 sm:p-8">
              <div className="grid gap-6 md:grid-cols-[minmax(0,1.2fr)_minmax(0,0.9fr)] md:items-center">
                <div className="space-y-3">
                  <h2 className="text-lg font-semibold tracking-tight text-slate-50 sm:text-2xl">
                    Start Smarter Academic Planning
                  </h2>
                  <p className="max-w-xl text-sm leading-relaxed text-blue-50/90 sm:text-base">
                    Give every student a trusted, always-available guide through
                    their academic journey—and give your advising team the space
                    to focus on what humans do best.
                  </p>
                </div>

                <div className="space-y-3">
                  <form
                    onSubmit={(e) => e.preventDefault()}
                    className="flex flex-col gap-3 sm:flex-row"
                  >
                    <div className="flex-1">
                      <label
                        htmlFor="email"
                        className="mb-1 block text-[11px] font-medium text-blue-50/80"
                      >
                        University or institutional email
                      </label>
                      <input
                        id="email"
                        type="email"
                        placeholder="you@university.edu"
                        className="w-full rounded-full border border-blue-500/40 bg-slate-950/70 px-4 py-2 text-xs text-slate-50 placeholder:text-slate-500 shadow-inner shadow-slate-950/70 focus:border-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-400/40"
                      />
                    </div>
                    <div className="flex items-end">
                      <button className="inline-flex w-full items-center justify-center rounded-full bg-gradient-to-r from-blue-500 to-cyan-400 px-6 py-2 text-xs font-semibold text-white shadow-lg shadow-blue-700/50 transition hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-200 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950 sm:w-auto">
                        Try AdvisorAI
                      </button>
                    </div>
                  </form>
                  <p className="text-[11px] text-blue-100/80">
                    No spam. We&apos;ll follow up with a short overview and
                    pilot options for your institution.
                  </p>
                </div>
              </div>
            </FadeInSection>
          </section>
        </main>

        {/* FOOTER */}
        <footer className="border-t border-slate-800/80 py-6 text-[11px] text-slate-400 sm:text-xs">
          <div className="mx-auto flex max-w-6xl flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-2">
              <span className="text-sm font-semibold text-slate-100">
                AdvisorAI
              </span>
              <span className="h-1 w-1 rounded-full bg-slate-600" />
              <span>AI-powered academic advising</span>
            </div>
            <div className="flex flex-wrap items-center gap-5">
              <button className="transition-colors hover:text-slate-200">
                Product
              </button>
              <button className="transition-colors hover:text-slate-200">
                Features
              </button>
              <button className="transition-colors hover:text-slate-200">
                Contact
              </button>
              <button className="transition-colors hover:text-slate-200">
                Privacy Policy
              </button>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}

