import Link from 'next/link';
import { Button } from '@/components/ui/button';
import type { ProjectLinks } from '@/lib/mdx';

export function ProjectLinks({ links, slug }: { links?: ProjectLinks; slug: string }) {
  const hasLinks = links?.demo || links?.github || links?.app;

  return (
    <div className="flex flex-wrap gap-2">
      <Button size="sm" variant="outline" asChild>
        <Link href={`/projects/${slug}`}>Case study</Link>
      </Button>
      {hasLinks && links?.demo ? (
        <Button size="sm" variant="ghost" asChild>
          <a href={links.demo} target="_blank" rel="noreferrer">
            Demo
          </a>
        </Button>
      ) : null}
      {hasLinks && links?.github ? (
        <Button size="sm" variant="ghost" asChild>
          <a href={links.github} target="_blank" rel="noreferrer">
            GitHub
          </a>
        </Button>
      ) : null}
      {hasLinks && links?.app ? (
        <Button size="sm" variant="ghost" asChild>
          <a href={links.app} target="_blank" rel="noreferrer">
            App link
          </a>
        </Button>
      ) : null}
    </div>
  );
}
