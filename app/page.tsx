import Script from 'next/script';
import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/badge';
import { Section } from '@/components/section';
import { CTARow } from '@/components/cta-row';
import { Metrics } from '@/components/metrics';
import { getAllProjects } from '@/lib/mdx';

export const dynamic = 'force-static';

export default async function HomePage() {
  const projects = await getAllProjects();
  const featured = projects.slice(0, 3);

  const personJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: 'Adnin Onofre',
    jobTitle: 'Mobile Engineer / Full-Stack Developer',
    knowsAbout: [
      'React Native',
      'Expo',
      'TypeScript',
      'React',
      'Next.js',
      'Vue.js',
      'Angular',
      'Laravel',
      'Node.js',
      'MySQL',
      'Redis',
      'RBAC',
      'SSO',
    ],
    url: process.env.SITE_URL || 'http://localhost:3000',
  };

  return (
    <div className="space-y-10">
      <Script
        id="person-jsonld"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
      />

      <section className="space-y-4">
        <div className="flex flex-wrap gap-2">
          <Badge>React Native (Expo)</Badge>
          <Badge>Laravel</Badge>
          <Badge>TypeScript</Badge>
          <Badge>Vue / Angular</Badge>
          <Badge>Clean Architecture</Badge>
        </div>

        <h1 className="text-3xl font-semibold tracking-tight">
          Mobile Engineer + Full-Stack Developer
        </h1>
        <p className="text-zinc-600">
          I partner with product + design to ship React Native (Expo) apps and Laravel/Next.js
          systems that stay reliable in daily use. Clean architecture, predictable UI states, and
          measurable delivery are the focus.
        </p>

        <ul className="list-disc space-y-2 pl-5 text-sm text-zinc-600">
          <li>8+ yrs shipping production releases across mobile + enterprise web</li>
          <li>Led GOBAI MVP across customer / rider / merchant journeys (Expo Router)</li>
          <li>Built RBAC/SSO portals that finance + ops teams rely on every day</li>
        </ul>

        <CTARow />
      </section>

      <Metrics />

      <Section
        title="What you can hire me for"
        subtitle="The strengths recruiters actually screen for (ownership, reliability, delivery)."
      >
        <div className="grid gap-4 sm:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>Production mobile delivery</CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-zinc-600">
              Expo Router navigation, responsive screens, stable networking, and predictable UI
              states (loading/empty/error). Built for real users, not demos.
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Enterprise-grade portals</CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-zinc-600">
              Admin dashboards, RBAC, audit-friendly workflows, and SSO integrations. I build tools
              that teams use every day.
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Clean architecture + scale</CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-zinc-600">
              Typed boundaries, thin controllers, reusable UI primitives, and predictable patterns so
              features ship without regressions.
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Delivery mindset</CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-zinc-600">
              I self-QA, write basic tests when needed, and prioritize clarity. Less drama, more
              shipped work.
            </CardContent>
          </Card>
        </div>
      </Section>

      <Section title="Featured case studies" subtitle="Short, recruiter-friendly writeups.">
        <div className="grid gap-4">
          {featured.map((p) => (
            <Card key={p.slug}>
              <CardHeader>
                <CardTitle className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                  <Link href={`/projects/${p.slug}`} className="no-underline hover:underline">
                    {p.title}
                  </Link>
                  <span className="text-xs font-normal text-zinc-500">
                    {p.role} • {p.year}
                  </span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 text-sm text-zinc-600">
                <div>{p.summary}</div>
                <div className="flex flex-wrap gap-2">
                  {(p.tags || []).slice(0, 6).map((t) => (
                    <Badge key={t}>{t}</Badge>
                  ))}
                </div>
                <div>
                  <Link href={`/projects/${p.slug}`} className="text-sm font-medium no-underline hover:underline">
                    Read case study →
                  </Link>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="pt-2">
          <Link href="/projects" className="text-sm font-medium no-underline hover:underline">
            View all projects →
          </Link>
        </div>
      </Section>

      <Section title="Recruiter notes" subtitle="Skimmable keywords for LinkedIn/Indeed match.">
        <Card>
          <CardContent className="pt-5 text-sm text-zinc-600">
            React Native • Expo • TypeScript • React • Next.js • Vue • Angular • Laravel • REST APIs •
            RBAC • SSO • MySQL • Redis • CI/CD • Testing • Performance • UI/UX polish
          </CardContent>
        </Card>
      </Section>
    </div>
  );
}
