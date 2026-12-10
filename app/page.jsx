'use client';

import React from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  ArrowRight,
  BarChart2,
  Briefcase,
  FileText,
  GraduationCap,
  LineChart,
  PenBox,
  ShieldCheck,
  Sparkles,
  Star,
  TrendingUp,
  UserCheck,
  Users,
  Award,
  CheckCircle2,
} from "lucide-react";
import AOSInit from "@/components/AOSInit";
import { SignInButton, SignedIn, SignedOut } from "@clerk/nextjs";
import QuoteOfTheDay from "@/components/quote-of-the-day";
import { useTranslation } from "@/hooks/useTranslation";
import { howItWorks } from "@/data/howItWorks";
import { faqs } from "@/data/faqs";

const features = [
  {
    icon: FileText,
    titleKey: "home.features.resume",
    desc: "Build ATS-optimised resumes with AI that rewrites bullets around impact and keywords for your industry.",
    href: "/resume",
  },
  {
    icon: PenBox,
    titleKey: "home.features.coverLetter",
    desc: "Turn any job description into a tailored, on-tone cover letter in seconds, then fine-tune it yourself.",
    href: "/ai-cover-letter",
  },
  {
    icon: GraduationCap,
    titleKey: "home.features.interview",
    desc: "Practise role-specific quizzes, get instant feedback and watch your interview readiness climb.",
    href: "/interview",
  },
  {
    icon: LineChart,
    titleKey: "home.features.analytics",
    desc: "Salary ranges, in-demand skills and market outlook for your industry, refreshed automatically.",
    href: "/dashboard",
  },
  {
    icon: Briefcase,
    title: "Job Tracker",
    desc: "Keep every application, interview and follow-up in one pipeline so nothing slips through.",
    href: "/job-tracker",
  },
  {
    icon: ShieldCheck,
    title: "Private by design",
    desc: "Secure sign-in and your career data stays yours. No selling, no spam.",
  },
];

const testimonials = [
  {
    quote: "This platform gave me the edge I needed. The analytics and AI coaching are a game-changer for my career.",
    name: "Alex Johnson",
    role: "Senior Product Manager, Microsoft",
  },
  {
    quote: "The resume builder and interview prep tools are top-notch. I landed my dream job in weeks!",
    name: "Priya Patel",
    role: "Marketing Director, Global Corp",
  },
  {
    quote: "Vyora's career insights helped me make informed decisions and accelerate my professional growth.",
    name: "David Chen",
    role: "Software Engineer, Google",
  },
  {
    quote: "The AI-powered interview preparation helped me build confidence and ace my technical interviews.",
    name: "Sarah Williams",
    role: "Data Scientist, Amazon",
  },
];

function PrimaryCTA({ children, size = "lg", className = "" }) {
  return (
    <>
      <SignedIn>
        <Link href="/dashboard">
          <Button size={size} className={`btn-brand rounded-full h-12 px-7 text-base ${className}`}>
            {children} <ArrowRight className="h-5 w-5" />
          </Button>
        </Link>
      </SignedIn>
      <SignedOut>
        <SignInButton>
          <Button size={size} className={`btn-brand rounded-full h-12 px-7 text-base ${className}`}>
            {children} <ArrowRight className="h-5 w-5" />
          </Button>
        </SignInButton>
      </SignedOut>
    </>
  );
}

function SectionHeading({ eyebrow, title, accent, subtitle }) {
  return (
    <div className="mx-auto mb-14 max-w-3xl text-center">
      {eyebrow && <span className="eyebrow mb-5">{eyebrow}</span>}
      <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight">
        <span className="text-foreground">{title} </span>
        {accent && <span className="text-gradient-brand">{accent}</span>}
      </h2>
      {subtitle && <p className="mt-5 text-lg text-muted-foreground">{subtitle}</p>}
    </div>
  );
}

export default function LandingPage() {
  const { t } = useTranslation();

  React.useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add("visible")),
      { threshold: 0.1, rootMargin: "0px 0px -50px 0px" }
    );
    document.querySelectorAll(".scroll-fade-in").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <AOSInit />
      <div className="grid-background fixed inset-0 z-0" />

      {/* HERO */}
      <section className="relative z-10 overflow-hidden">
        <div className="mx-auto grid max-w-7xl items-center gap-14 px-4 sm:px-6 lg:px-8 pt-16 pb-20 sm:pt-24 lg:grid-cols-[1.05fr_1fr] lg:pb-28">
          <div className="text-center lg:text-left" data-aos="fade-up">
            <span className="eyebrow mb-7">
              <Star className="h-3.5 w-3.5 fill-current" />
              Trusted by 10,000+ professionals
            </span>
            <h1 className="text-[2.6rem] leading-[1.05] sm:text-6xl lg:text-[4.25rem] font-extrabold tracking-[-0.035em]">
              <span className="text-foreground">Your next career move, </span>
              <span className="text-gradient-brand">planned by AI.</span>
            </h1>
            <p className="mx-auto mt-6 max-w-xl text-lg sm:text-xl text-muted-foreground lg:mx-0">
              {t("home.hero.subtitle")}. Vyora is the strategist in your corner, from the first draft of your resume to
              the final interview.
            </p>
            <div className="mt-9 flex flex-col items-center gap-3 sm:flex-row sm:justify-center lg:justify-start">
              <PrimaryCTA>{t("home.hero.cta")}</PrimaryCTA>
              <Link href="#features">
                <Button size="lg" variant="outline" className="h-12 rounded-full px-7 text-base border-border bg-transparent hover:bg-accent">
                  Explore features
                </Button>
              </Link>
            </div>
            <dl className="mt-10 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-sm text-muted-foreground lg:justify-start">
              <div className="flex items-center gap-2">
                <Users className="h-4 w-4 text-highlight" /> <dt className="sr-only">Users</dt>
                <dd>10K+ users</dd>
              </div>
              <div className="flex items-center gap-2">
                <TrendingUp className="h-4 w-4 text-highlight" /> <dt className="sr-only">Success rate</dt>
                <dd>95% success rate</dd>
              </div>
              <div className="flex items-center gap-2">
                <Award className="h-4 w-4 text-highlight" /> <dt className="sr-only">Languages</dt>
                <dd>English · हिन्दी · Español</dd>
              </div>
            </dl>
          </div>

          <HeroPreview />
        </div>
      </section>

      {/* FEATURES */}
      <section id="features" className="relative z-10 py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow={<><Sparkles className="h-3.5 w-3.5" /> Everything in one place</>}
            title="Powerful"
            accent="tools"
            subtitle="Everything you need to accelerate your career growth and reach your professional goals."
          />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((f, i) => (
              <FeatureCard key={f.title || f.titleKey} {...f} title={f.title || t(f.titleKey)} delay={i * 60} />
            ))}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section id="how-it-works" className="relative z-10 py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="How it works"
            title="Four steps to your"
            accent="next role"
            subtitle="Tell Vyora about yourself once. Every tool adapts to your industry, experience and goals."
          />
          <ol className="relative grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {howItWorks.map((step, i) => (
              <li key={step.title} className="surface-card rounded-2xl p-6" data-aos="fade-up" data-aos-delay={i * 80}>
                <div className="mb-5 flex items-center justify-between">
                  <span className="font-display text-4xl font-extrabold text-gradient-brand">0{i + 1}</span>
                  <span className="grid h-11 w-11 place-items-center rounded-xl bg-primary/15 text-brand-soft ring-1 ring-primary/30 [&_svg]:h-5 [&_svg]:w-5 [&_svg]:text-brand-soft">
                    {step.icon}
                  </span>
                </div>
                <h3 className="text-lg font-semibold text-foreground">{step.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{step.description}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* QUOTE + ANALYTICS */}
      <section id="analytics" className="relative z-10 py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Visual analytics"
            title="See your progress"
            accent="at a glance"
            subtitle="Real-time insights and data-driven recommendations to sharpen your career strategy."
          />
          <div className="grid gap-5 lg:grid-cols-3">
            <div className="surface-card flex flex-col items-center justify-center rounded-2xl p-8" data-aos="zoom-in">
              <DonutChart percent={82} />
              <span className="mt-5 text-sm font-medium uppercase tracking-[0.12em] text-muted-foreground">Profile completion</span>
            </div>
            <div className="grid gap-5">
              <KPIWidget icon={BarChart2} label="Applications sent" value="37" trend="+12 this month" />
              <KPIWidget icon={UserCheck} label="Interview success" value="78%" trend="+9 pts vs last quarter" />
            </div>
            <div id="quote" className="flex" data-aos="fade-up" data-aos-delay="120">
              <QuoteOfTheDay />
            </div>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section id="testimonials" className="relative z-10 py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Success stories"
            title="Loved by"
            accent="ambitious professionals"
            subtitle="Hear from people who changed the direction of their careers with Vyora."
          />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {testimonials.map((item, i) => (
              <TestimonialCard key={item.name} {...item} delay={i * 80} />
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="relative z-10 py-20 sm:py-28">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="FAQ" title="Questions," accent="answered" />
          <Accordion type="single" collapsible className="surface-panel divide-y divide-border px-2 sm:px-4">
            {faqs.map((faq, i) => (
              <AccordionItem key={i} value={`faq-${i}`} className="border-0">
                <AccordionTrigger className="px-3 py-5 text-left text-base font-semibold hover:no-underline">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="px-3 pb-5 text-muted-foreground leading-relaxed">{faq.answer}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="relative z-10 px-4 sm:px-6 lg:px-8 pb-24 pt-8">
        <div className="relative isolate mx-auto max-w-5xl overflow-hidden rounded-3xl border border-primary/30 p-10 text-center sm:p-16">
          <div className="absolute inset-0 -z-10 bg-brand opacity-[0.18]" />
          <div className="absolute -top-24 left-1/2 -z-10 h-64 w-[36rem] -translate-x-1/2 rounded-full bg-primary/40 blur-3xl" />
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-foreground">{t("home.cta.title")}</h2>
          <p className="mx-auto mt-5 max-w-2xl text-lg text-foreground/75">{t("home.cta.subtitle")}</p>
          <div className="mt-9 flex justify-center">
            <PrimaryCTA>{t("home.cta.button")}</PrimaryCTA>
          </div>
        </div>
      </section>
    </>
  );
}

/* Coded product preview instead of a stock illustration */
function HeroPreview() {
  const skills = [
    { name: "System design", value: 86 },
    { name: "React & Next.js", value: 92 },
    { name: "Stakeholder comms", value: 74 },
  ];
  return (
    <div className="relative isolate mx-auto w-full max-w-xl" data-aos="fade-up" data-aos-delay="150">
      <div className="absolute -inset-6 -z-10 rounded-[2.5rem] bg-brand opacity-25 blur-3xl" />
      <div className="surface-panel overflow-hidden rounded-3xl">
        <div className="flex items-center gap-2 border-b border-border px-5 py-3.5">
          <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
          <span className="ml-3 text-xs text-muted-foreground">vyora · career overview</span>
        </div>
        <div className="grid gap-4 p-5 sm:grid-cols-2">
          <div className="rounded-2xl border border-border bg-card/80 p-4">
            <p className="text-xs uppercase tracking-[0.12em] text-muted-foreground">Resume ATS score</p>
            <div className="mt-2 flex items-end gap-2">
              <span className="font-display text-4xl font-bold text-foreground">92</span>
              <span className="mb-1 text-sm font-medium text-success">+18</span>
            </div>
            <div className="mt-3 h-2 rounded-full bg-muted">
              <div className="h-2 w-[92%] rounded-full bg-brand" />
            </div>
          </div>
          <div className="rounded-2xl border border-border bg-card/80 p-4">
            <p className="text-xs uppercase tracking-[0.12em] text-muted-foreground">Interview readiness</p>
            <div className="mt-2 flex items-end gap-2">
              <span className="font-display text-4xl font-bold text-foreground">78%</span>
            </div>
            <div className="mt-3 flex h-12 items-end gap-1.5">
              {[34, 46, 41, 57, 63, 60, 72, 86].map((h, i) => (
                <span key={i} className="flex-1 rounded-sm bg-primary/70" style={{ height: `${h}%`, opacity: 0.45 + i * 0.07 }} />
              ))}
            </div>
          </div>
          <div className="rounded-2xl border border-border bg-card/80 p-4 sm:col-span-2">
            <div className="mb-3 flex items-center justify-between">
              <p className="text-sm font-semibold text-foreground">Top skills for your target role</p>
              <span className="rounded-full bg-highlight/15 px-2.5 py-0.5 text-xs font-medium text-highlight">Live</span>
            </div>
            <ul className="space-y-3">
              {skills.map((s) => (
                <li key={s.name}>
                  <div className="mb-1 flex justify-between text-xs">
                    <span className="text-muted-foreground">{s.name}</span>
                    <span className="text-foreground">{s.value}%</span>
                  </div>
                  <div className="h-1.5 rounded-full bg-muted">
                    <div className="h-1.5 rounded-full bg-highlight/80" style={{ width: `${s.value}%` }} />
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
      <div className="surface-card absolute -top-7 -right-4 hidden items-center gap-3 rounded-2xl px-4 py-3 sm:flex animate-float">
        <CheckCircle2 className="h-5 w-5 text-success" />
        <div>
          <p className="text-sm font-semibold text-foreground">Cover letter ready</p>
          <p className="text-xs text-muted-foreground">Tailored to Senior PM · Acme</p>
        </div>
      </div>
    </div>
  );
}

function FeatureCard({ icon: Icon, title, desc, href, delay }) {
  const body = (
    <>
      <span className="mb-5 grid h-12 w-12 place-items-center rounded-xl bg-primary/15 ring-1 ring-primary/30 group-hover:bg-primary/25">
        <Icon className="h-6 w-6 text-brand-soft" />
      </span>
      <h3 className="text-lg font-semibold text-foreground">{title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{desc}</p>
      {href && (
        <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-highlight">
          Open <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </span>
      )}
    </>
  );
  const cls = "surface-card group flex h-full flex-col rounded-2xl p-6 hover:-translate-y-1";
  return (
    <div data-aos="fade-up" data-aos-delay={delay}>
      {href ? (
        <Link href={href} className={cls}>
          {body}
        </Link>
      ) : (
        <div className={cls}>{body}</div>
      )}
    </div>
  );
}

function DonutChart({ percent }) {
  const radius = 64;
  const stroke = 12;
  const r = radius - stroke / 2;
  const c = r * 2 * Math.PI;
  const offset = c - (percent / 100) * c;
  return (
    <svg width={radius * 2} height={radius * 2} viewBox={`0 0 ${radius * 2} ${radius * 2}`} role="img" aria-label={`${percent}% complete`}>
      <defs>
        <linearGradient id="donutGradient" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#8b6cff" />
          <stop offset="100%" stopColor="#2dd4bf" />
        </linearGradient>
      </defs>
      <circle stroke="#1f2238" fill="none" strokeWidth={stroke} cx={radius} cy={radius} r={r} />
      <circle
        stroke="url(#donutGradient)"
        fill="none"
        strokeWidth={stroke}
        strokeLinecap="round"
        strokeDasharray={`${c} ${c}`}
        strokeDashoffset={offset}
        cx={radius}
        cy={radius}
        r={r}
        transform={`rotate(-90 ${radius} ${radius})`}
        style={{ transition: "stroke-dashoffset 1s" }}
      />
      <text x="50%" y="50%" textAnchor="middle" dy=".35em" fontSize="1.75rem" fill="#eceef8" fontWeight="700">
        {percent}%
      </text>
    </svg>
  );
}

function KPIWidget({ icon: Icon, label, value, trend }) {
  return (
    <div className="surface-card flex items-center gap-5 rounded-2xl p-6" data-aos="fade-up">
      <span className="grid h-12 w-12 place-items-center rounded-xl bg-brand shadow-glow">
        <Icon className="h-6 w-6 text-white" />
      </span>
      <div>
        <p className="text-sm text-muted-foreground">{label}</p>
        <p className="font-display text-3xl font-bold text-foreground">{value}</p>
        <p className="text-xs text-success">{trend}</p>
      </div>
    </div>
  );
}

function TestimonialCard({ quote, name, role, delay }) {
  return (
    <figure className="surface-card flex h-full flex-col rounded-2xl p-6" data-aos="fade-up" data-aos-delay={delay}>
      <div className="mb-4 flex gap-0.5 text-warning">
        {Array.from({ length: 5 }).map((_, i) => (
          <Star key={i} className="h-4 w-4 fill-current" />
        ))}
      </div>
      <blockquote className="flex-1 border-0 pl-0 not-italic text-[0.95rem] leading-relaxed text-foreground/90">
        “{quote}”
      </blockquote>
      <figcaption className="mt-6 flex items-center gap-3">
        <span aria-hidden="true" className="grid h-11 w-11 place-items-center rounded-full bg-brand text-sm font-semibold text-white ring-2 ring-primary/30">
          {name.split(" ").map((n) => n[0]).join("")}
        </span>
        <div>
          <p className="text-sm font-semibold text-foreground">{name}</p>
          <p className="text-xs text-muted-foreground">{role}</p>
        </div>
      </figcaption>
    </figure>
  );
}
