import { Link, useParams } from "react-router-dom";
import { Card } from "../components/ui/Card";
import { PageHeader } from "../components/ui";
import { Button } from "../components/ui";

export interface DetailPageProps {
  readonly resourceName: 'Session' | 'Track' | 'Driver';
  backTo: string;
}

export function DetailPage({ resourceName, backTo }: DetailPageProps) {
  const { id } = useParams<{ id: string }>();

  return (
    <div>
      <PageHeader
        tag={`${resourceName.toUpperCase()} // Detail view`}
        title={`${resourceName} #${id}`}
        subtitle="Detailed view of the record and related data"
        actions={
          <Link to={backTo}>
            <Button variant="secondary" size="sm">
              ← Back to list
            </Button>
          </Link>
        }
      />

      <div className="grid gap-5 md:grid-cols-2">
        <Card>
          <div className="font-mono text-xs uppercase text-muted">
            Informations
          </div>
          <p className="mt-3 text-sm text-foreground-secondary">
            Tutaj wyświetlimy pola obiektu <span className="font-mono text-foreground">{resourceName}</span> o ID{' '}
            <span className="font-mono text-primary">#{id}</span>.
          </p>
        </Card>

        <Card>
          <div className="font-mono text-xs uppercase text-muted">
            Relations
          </div>
          <p className="mt-3 text-sm text-foreground-secondary">
            Sekcja na powiązane rekordy (np. sesje kierowcy lub toru).
          </p>
        </Card>
      </div>
    </div>
  )
}