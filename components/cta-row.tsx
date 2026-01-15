import Link from 'next/link';
import { Button } from '@/components/ui/button';

export function CTARow() {
  return (
    <div className="flex flex-wrap gap-3">
      <Button asChild>
        <Link href="/projects">View case studies</Link>
      </Button>
      <Button variant="outline" asChild>
        <a href="/resume.pdf" target="_blank" rel="noreferrer">
          Download résumé
        </a>
      </Button>
      <Button variant="ghost" asChild>
        <Link href="/contact">Contact</Link>
      </Button>
    </div>
  );
}
