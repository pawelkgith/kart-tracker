import { Link } from "react-router-dom";
import { Card } from "../components/ui";
import { PageHeader } from "../components/ui";
import { Button } from "../components/ui";

const sections = [
  {
    title: 'Sessions',
    code: '01 // LAP TIMES',
    description:
    'Browse rides, sort by best lap times and filter results',
    to: '/sessions'
  },
  {
    title: 'Tracks',
    code: '02 // CIRCUITS',
    description:
      'Manage karting tracks, their length, localisation and lap records',
    to: '/tracks'
  },
  {
    title: 'Drivers',
    code: '03 // DRIVERS',
    description:
      'Drivers, competitors profiles and their tracks session history',
    to: '/drivers'
  }
];

export function OverviewPage() {
  return (
    <div>
      <PageHeader
        tag="Dashboard // Overview"
        title="Kart Tracker"
        subtitle="Pick module to manage data or browse details."
      />

      <div className="grid gap-5 md:grid-cols-3">
        {sections.map((section) => (
          <Card key={section.to} hoverable className="flex flex-col justify-between">
            <div>
              <div className="font-mono text-xs text-primary">{section.code}</div>
              <h2 className="mt-2 text-xl font-semibold text-foreground">
                {section.title}
              </h2>
              <p className="mt-2 text-sm text-foreground-secondary leading-relaxed">
                {section.description}
              </p>
            </div>

            <div className="mt-6">
              <Link to={section.to}>
                <Button variant="secondary" className="w-full">
                  Browse {section.title}
                </Button>
              </Link>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}