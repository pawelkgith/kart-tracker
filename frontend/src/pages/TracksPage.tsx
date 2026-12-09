import { Link } from 'react-router-dom';
import { Card } from '../components/ui/Card';
import { PageHeader } from '../components/ui/PageHeader';
import { Button } from '../components/ui/Button';

export function TracksPage() {
  return (
    <div>
      <PageHeader
        tag="02 // Tracks"
        title="Karting tracks"
        subtitle="Browse and manage racing tracks"
        actions={<Button>+ Add track</Button>}
      />

      <Card>
        <div className="flex items-center justify-between border-b border-border pb-4 mb-4">
          <span className="font-mono text-xs text-muted">
            SORTING & PAGINATION BAR
          </span>
          <Link to="/tracks/1">
            <Button variant="ghost" size="sm">
              Example detail view
            </Button>
          </Link>
        </div>

        <div className="py-12 text-center text-sm text-muted">
          Slot for tracks table
        </div>
      </Card>
    </div>
  );
}