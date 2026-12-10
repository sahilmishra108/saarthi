import Link from "next/link";
import { Button } from "@/components/ui/button";
import { LogoMark } from "@/components/logo";

export default function NotFound() {
  return (
    <div className="relative flex min-h-[80vh] flex-col items-center justify-center px-4 text-center">
      <div className="pointer-events-none absolute left-1/2 top-1/3 -z-10 h-72 w-[30rem] -translate-x-1/2 rounded-full bg-primary/20 blur-3xl" />
      <LogoMark className="mb-8 h-14 w-14" />
      <p className="font-display text-7xl sm:text-8xl font-extrabold text-gradient-brand">404</p>
      <h1 className="mt-4 text-2xl sm:text-3xl font-semibold text-foreground">This path doesn&apos;t lead anywhere</h1>
      <p className="mt-3 max-w-md text-muted-foreground">
        The page you&apos;re looking for doesn&apos;t exist or has moved. Let&apos;s get you back on track.
      </p>
      <Link href="/" className="mt-8">
        <Button className="btn-brand h-11 rounded-full px-6">Return home</Button>
      </Link>
    </div>
  );
}
