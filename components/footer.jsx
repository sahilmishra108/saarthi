import Link from "next/link";
import { Github } from "lucide-react";
import Logo from "./logo";

const product = [
  { href: "/dashboard", label: "Industry insights" },
  { href: "/resume", label: "Resume builder" },
  { href: "/ai-cover-letter", label: "Cover letters" },
  { href: "/interview", label: "Interview prep" },
  { href: "/job-tracker", label: "Job tracker" },
];

const explore = [
  { href: "/#features", label: "Features" },
  { href: "/#how-it-works", label: "How it works" },
  { href: "/#testimonials", label: "Stories" },
  { href: "/#faq", label: "FAQ" },
];

export default function Footer() {
  return (
    <footer className="relative z-10 border-t border-border/80 bg-background/80 backdrop-blur">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
          <div className="space-y-4 max-w-sm">
            <Link href="/" aria-label="Vyora home">
              <Logo />
            </Link>
            <p className="text-sm text-muted-foreground">
              Your AI career strategist. Sharper resumes, tailored cover letters, confident interviews and a clear view
              of your job search.
            </p>
            <a
              href="https://github.com/sahilmishra108/Saarthi"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-border px-3 py-1.5 text-sm text-muted-foreground hover:text-foreground hover:border-primary/60"
            >
              <Github className="h-4 w-4" /> View on GitHub
            </a>
          </div>

          <FooterColumn title="Product" links={product} />
          <FooterColumn title="Explore" links={explore} />
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-border/80 pt-6 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between sm:pr-20">
          <p>© {new Date().getFullYear()} Vyora. All rights reserved.</p>
          <p>
            Made by <span className="text-foreground font-medium">Sahil Mishra</span>
          </p>
        </div>
      </div>
    </footer>
  );
}

function FooterColumn({ title, links }) {
  return (
    <div>
      <h3 className="mb-4 text-sm font-semibold uppercase tracking-[0.12em] text-foreground/90">{title}</h3>
      <ul className="space-y-2.5">
        {links.map((l) => (
          <li key={l.href}>
            <Link href={l.href} className="text-sm text-muted-foreground hover:text-highlight">
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
