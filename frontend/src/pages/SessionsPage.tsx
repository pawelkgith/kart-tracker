import { Link } from 'react-router-dom';
import { Card } from '../components/ui/Card';
import { PageHeader } from '../components/ui/PageHeader';
import { Button } from '../components/ui/Button';

export function SessionsPage() {
  return (
    <div>
      <PageHeader
        tag="01 // SESSIONS"
        title="Racing sessions"
        subtitle="Browse and manage racing sessions"
        actions={<Button>+ Add session</Button>}
      />

      <Card>
        <div className="flex items-center justify-between border-b border-border pb-4 mb-4">
          <span className="font-mono text-xs text-muted">
            SORTING & PAGINATION BAR
          </span>
          <Link to="/sessions/1">
            <Button variant="ghost" size="sm">
              Example detail view
            </Button>
          </Link>
        </div>

        <div className="py-12 text-center text-sm text-muted">
          Slot for sessions table
        </div>
      </Card>
    </div>
  );
}