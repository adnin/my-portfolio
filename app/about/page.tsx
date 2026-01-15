import type { Metadata } from 'next';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/badge';
import { Section } from '@/components/section';

export const metadata: Metadata = {
  title: 'About',
  description: 'Background, strengths, and how I work.',
};

export default function AboutPage() {
  return (
    <div className="space-y-8">
      <div className="space-y-2">
        <h1 className="text-2xl font-semibold tracking-tight">About</h1>
        <p className="text-zinc-600">
          I build production mobile apps and enterprise web systems. I’m strongest when the work
          needs clean structure, reliable delivery, and UI that feels “daily-use”.
        </p>
      </div>

      <Section title="Strengths">
        <div className="flex flex-wrap gap-2">
          <Badge>Ownership</Badge>
          <Badge>Clean architecture</Badge>
          <Badge>Reliable delivery</Badge>
          <Badge>UX polish</Badge>
          <Badge>Debugging</Badge>
          <Badge>Shipping mindset</Badge>
        </div>
      </Section>

      <Section title="How I work">
        <Card>
          <CardContent className="prose prose-zinc max-w-none pt-5">
            <ul>
              <li>Clarify requirements fast, then ship in small safe steps.</li>
              <li>Prefer typed boundaries and predictable patterns over clever code.</li>
              <li>Self-QA with real user flows; add tests where they pay back.</li>
              <li>Write documentation that helps the next developer (including future me).</li>
            </ul>
          </CardContent>
        </Card>
      </Section>

      <Section title="Primary stack">
        <Card>
          <CardContent className="pt-5 text-sm text-zinc-600">
            React Native (Expo) • TypeScript • React/Next.js • Vue/Angular • Laravel • Node.js •
            MySQL • Redis
          </CardContent>
        </Card>
      </Section>
    </div>
  );
}
