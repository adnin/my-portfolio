import { getAllProjects } from '@/lib/mdx';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/badge';
import { ProjectLinks } from '@/components/project-links';

export const dynamic = 'force-static';

export default async function ProjectsPage() {
  const projects = await getAllProjects();

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <h1 className="text-2xl font-semibold tracking-tight">Projects</h1>
        <p className="text-zinc-600">
          Recruiter-friendly case studies: problem → constraints → solution → results.
        </p>
      </div>

      <div className="grid gap-4">
        {projects.map((p) => (
          <Card key={p.slug}>
            <CardHeader>
              <CardTitle className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                <span>{p.title}</span>
                <span className="text-xs font-normal text-zinc-500">{p.year}</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-sm text-zinc-600">
              <div className="flex flex-wrap gap-x-3 gap-y-1">
                <span>{p.role}</span>
                <span className="text-zinc-400">•</span>
                <span>{p.stack}</span>
              </div>

              {p.summary ? <p>{p.summary}</p> : null}

              {p.tags?.length ? (
                <div className="flex flex-wrap gap-2">
                  {p.tags.slice(0, 8).map((t) => (
                    <Badge key={t}>{t}</Badge>
                  ))}
                </div>
              ) : null}

              <ProjectLinks links={p.links} slug={p.slug} />
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
