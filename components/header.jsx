"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button } from "./ui/button";
import {
  PenBox,
  LayoutDashboard,
  FileText,
  GraduationCap,
  Briefcase,
  Menu,
  ArrowRight,
} from "lucide-react";
import { SignedIn, SignedOut, SignInButton, UserButton } from "@clerk/nextjs";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import LanguageSwitcher from "./language-switcher";
import Logo from "./logo";
import { useTranslation } from "@/hooks/useTranslation";
import { cn } from "@/lib/utils";

const userButtonAppearance = {
  elements: {
    avatarBox: "w-9 h-9 ring-2 ring-primary/40",
    userButtonPopoverCard: "shadow-xl",
  },
};

const Header = () => {
  const { t } = useTranslation();
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const appNav = [
    { href: "/dashboard", icon: LayoutDashboard, label: t("header.industryInsights") },
    { href: "/resume", icon: FileText, label: t("header.buildResume") },
    { href: "/ai-cover-letter", icon: PenBox, label: t("header.coverLetter") },
    { href: "/interview", icon: GraduationCap, label: t("header.interviewPrep") },
    { href: "/job-tracker", icon: Briefcase, label: t("header.jobTracker") },
  ];

  const siteNav = [
    { href: "/#features", label: "Features" },
    { href: "/#how-it-works", label: "How it works" },
    { href: "/#testimonials", label: "Stories" },
    { href: "/#faq", label: "FAQ" },
  ];

  const isActive = (href) => pathname === href || pathname?.startsWith(`${href}/`);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 border-b transition-colors",
        scrolled
          ? "border-border/80 bg-background/80 backdrop-blur-xl supports-[backdrop-filter]:bg-background/65"
          : "border-transparent bg-background/40 backdrop-blur-md"
      )}
    >
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link href="/" aria-label="Vyora home" className="rounded-lg">
          <Logo />
        </Link>

        {/* Desktop navigation */}
        <div className="hidden lg:flex items-center gap-1">
          <SignedIn>
            {appNav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "inline-flex items-center gap-2 rounded-full px-3.5 py-2 text-sm font-medium",
                  isActive(item.href)
                    ? "bg-primary/15 text-foreground ring-1 ring-primary/40"
                    : "text-muted-foreground hover:text-foreground hover:bg-accent"
                )}
              >
                <item.icon className={cn("h-4 w-4", isActive(item.href) && "text-brand-soft")} />
                {item.label}
              </Link>
            ))}
          </SignedIn>
          <SignedOut>
            {siteNav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-full px-3.5 py-2 text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-accent"
              >
                {item.label}
              </Link>
            ))}
          </SignedOut>
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          <LanguageSwitcher />

          <SignedOut>
            <SignInButton>
              <Button variant="ghost" size="sm" className="hidden sm:inline-flex text-muted-foreground hover:text-foreground">
                {t("header.signIn")}
              </Button>
            </SignInButton>
            <SignInButton>
              <Button size="sm" className="btn-brand rounded-full px-4">
                {t("home.hero.cta")} <ArrowRight className="h-4 w-4" />
              </Button>
            </SignInButton>
          </SignedOut>

          <SignedIn>
            <UserButton appearance={userButtonAppearance} afterSignOutUrl="/" />
          </SignedIn>

          {/* Mobile / tablet menu */}
          <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="lg:hidden" aria-label="Open menu">
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[290px] sm:w-[340px] border-l border-border bg-popover/95 backdrop-blur-xl">
              <SheetHeader className="border-b border-border pb-4">
                <SheetTitle className="text-left">
                  <Logo />
                </SheetTitle>
              </SheetHeader>
              <div className="mt-2 space-y-1 px-2">
                <SignedIn>
                  {appNav.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className={cn(
                        "flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium",
                        isActive(item.href)
                          ? "bg-primary/15 text-foreground"
                          : "text-muted-foreground hover:bg-accent hover:text-foreground"
                      )}
                    >
                      <item.icon className="h-4 w-4 text-brand-soft" />
                      {item.label}
                    </Link>
                  ))}
                </SignedIn>
                <SignedOut>
                  {siteNav.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className="flex items-center rounded-xl px-3 py-3 text-sm font-medium text-muted-foreground hover:bg-accent hover:text-foreground"
                    >
                      {item.label}
                    </Link>
                  ))}
                  <div className="pt-3">
                    <SignInButton>
                      <Button className="btn-brand w-full rounded-full">{t("header.signIn")}</Button>
                    </SignInButton>
                  </div>
                </SignedOut>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </nav>
    </header>
  );
};

export default Header;
