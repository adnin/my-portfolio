import { notFound } from 'next/navigation';
import { getAllProjects, getProjectBySlug } from '@/lib/mdx';
import { MDXContent } from '@/components/mdx-content';
import { Badge } from '@/components/badge';
import { ProjectLinks } from '@/components/project-links';

export const dynamicParams = false;

export async function generateStaticParams() {
  const projects = await getAllProjects();
  return projects.map((p) => ({ slug: p.slug }));
}

export default async function ProjectDetailPage({ params }: { params: { slug: string } }) {
  const project = await getProjectBySlug(params.slug);
  if (!project) return notFound();

  const fm = project.frontMatter;

  return (
    <article className="space-y-6">
      <header className="space-y-3">
        <div className="space-y-1">
          <h1 className="text-2xl font-semibold tracking-tight">{fm.title}</h1>
          <p className="text-sm text-zinc-600">
            {fm.role} • {fm.stack} • {fm.year}
          </p>
        </div>

        {fm.tags?.length ? (
          <div className="flex flex-wrap gap-2">
            {fm.tags.map((t) => (
              <Badge key={t}>{t}</Badge>
            ))}
          </div>
        ) : null}

        <ProjectLinks links={fm.links} slug={project.slug} />
      </header>

      <div className="prose prose-zinc max-w-none">
        <MDXContent source={project.source} />
      </div>
    </article>
  );
}
