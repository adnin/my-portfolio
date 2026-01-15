import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export function Metrics() {
  // Replace placeholders with real numbers when ready
  const items = [
    { label: 'Years shipping production apps', value: '8+ yrs' },
    { label: 'Core focus', value: 'Mobile + Full-Stack' },
    { label: 'Strengths', value: 'Reliability, UX, Architecture' },
  ];

  return (
    <div className="grid gap-4 sm:grid-cols-3">
      {items.map((i) => (
        <Card key={i.label}>
          <CardHeader>
            <CardTitle className="text-sm font-medium text-zinc-500">{i.label}</CardTitle>
          </CardHeader>
          <CardContent className="text-xl font-semibold">{i.value}</CardContent>
        </Card>
      ))}
    </div>
  );
}
