import Link from 'next/link';
import { Button } from './ui/button';

export function SiteHeader() {
  return (
    <header className="border-b border-zinc-100">
      <div className="mx-auto flex max-w-4xl items-center justify-between px-4 py-4">
        <Link href="/" className="no-underline">
          <span className="text-sm font-semibold tracking-tight">Adnin</span>
        </Link>

        <nav className="flex items-center gap-1">
          <Button variant="ghost" asChild>
            <Link href="/projects">Projects</Link>
          </Button>
          <Button variant="ghost" asChild>
            <Link href="/resume">Resume</Link>
          </Button>
          <Button variant="ghost" asChild>
            <Link href="/about">About</Link>
          </Button>
          <Button variant="ghost" asChild>
            <Link href="/contact">Contact</Link>
          </Button>
        </nav>
      </div>
    </header>
  );
}
