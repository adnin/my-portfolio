import type { Metadata } from 'next';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/badge';
import { Section } from '@/components/section';
import { headline, location, summary, coreSkills, roles, projects } from '@/lib/resume';

export const metadata: Metadata = {
  title: 'Resume',
  description: 'Resume summary, skills, experience, and projects.',
};

export default function ResumePage() {
  return (
    <div className="space-y-8">
      <div className="space-y-2">
        <h1 className="text-2xl font-semibold tracking-tight">Resume</h1>
        <p className="text-zinc-600">
          {headline} • {location}
        </p>
        <div className="pt-2">
          <a className="text-sm font-medium no-underline hover:underline" href="/resume.pdf" target="_blank" rel="noreferrer">
            Download résumé PDF →
          </a>
        </div>
      </div>

      <Section title="Summary">
        <Card>
          <CardContent className="prose prose-zinc max-w-none pt-5">
            <ul>
              {summary.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
          </CardContent>
        </Card>
      </Section>

      <Section title="Core skills">
        <div className="flex flex-wrap gap-2">
          {coreSkills.map((s) => (
            <Badge key={s}>{s}</Badge>
          ))}
        </div>
      </Section>

      <Section title="Experience">
        <div className="grid gap-4">
          {roles.map((r) => (
            <Card key={`${r.company}-${r.title}`}>
              <CardHeader>
                <CardTitle className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
                  <span>{r.title} — {r.company}</span>
                  <span className="text-xs font-normal text-zinc-500">{r.dates}</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="prose prose-zinc max-w-none pt-0">
                <ul>
                  {r.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>
      </Section>

      <Section title="Selected projects">
        <Card>
          <CardContent className="prose prose-zinc max-w-none pt-5">
            {projects.map((p) => (
              <div key={p.name} className="mb-4">
                <strong>{p.name}</strong>
                <ul>
                  {p.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              </div>
            ))}
          </CardContent>
        </Card>
      </Section>

      <Section title="Recruiter-friendly keywords">
        <Card>
          <CardContent className="pt-5 text-sm text-zinc-600">
            React Native • Expo • TypeScript • React • Next.js • Vue • Angular • Laravel • REST APIs •
            RBAC • SSO • MySQL • Redis • CI/CD • Playwright • Testing • Performance • UX polish
          </CardContent>
        </Card>
      </Section>
    </div>
  );
}
