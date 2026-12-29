import { Link, useParams } from "react-router-dom";
import type { ReactNode } from "react";
import { Card, PageHeader, Button } from "../components";

export interface DetailPageProps {
  readonly resourceName: 'Session' | 'Track' | 'Driver';
  readonly title?: string;
  readonly subtitle?: string;
  readonly backTo: string;
  readonly actions?: ReactNode;
  readonly isLoading?: boolean;
  readonly error?: string | null;
  readonly info?: ReactNode;
  readonly relations?: ReactNode;
  readonly infoTitle?: string;
  readonly relationsTitle?: string;
  readonly children?: ReactNode;
}

export function DetailPage({ 
  resourceName, 
  title,
  backTo,
  subtitle = 'Detailed view of the record and related data',
  actions,
  isLoading = false,
  error = null,
  info,
  relations,
  relationsTitle,
  infoTitle = 'Informations',
  children 
}: DetailPageProps) {
  const { id } = useParams<{ id: string }>();

  return (
    <div>
      <PageHeader
        tag={`${resourceName.toUpperCase()} // #${id ?? '-'}`}
        title={title || `${resourceName} #${id ?? '-'}`}
        subtitle={subtitle}
        actions={
          <div className="flex items-center gap-2">
            {actions}
            <Link to={backTo}>
              <Button variant="secondary" size="sm">
                ← Back to list
              </Button>
            </Link>
          </div>
        }
      />

      {isLoading && (
        <Card>
          <p className="font-mono text-sm text-muted">
            Loading {resourceName.toLowerCase()}...
          </p>
        </Card>
      )}

      {!isLoading && !error && (
        <>
          {(info || relations) && (
            <div className="grid gap-5 md:grid-cols-2">
              {info && (
                <Card>
                  <div className="font-mono text-xs uppercase text-muted">
                    {infoTitle}
                  </div>
                  <div className="mt-4">{info}</div>
                </Card>
              )}

              {relations && (
                <Card>
                  <div className="font-mono text-xs uppercase text-muted">
                    {relationsTitle}
                  </div>
                  <div className="mt-4">{relations}</div>
                </Card>
              )}
            </div>
          )}

          {children && <div className="mt-5">{children}</div>}
        </>
      )}
    </div>
  );
};