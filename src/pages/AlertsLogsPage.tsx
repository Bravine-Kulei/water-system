import React from 'react';
import { DashboardLayout } from '../components/layout/DashboardLayout';
import { DataTable } from '../components/ui/DataTable';
import { StatusBadge } from '../components/ui/StatusBadge';
import { mockAlerts } from '../data/mockData';
import { CheckCircle, Trash2 } from 'lucide-react';
export function AlertsLogsPage() {
  const columns = [
  {
    header: 'Severity',
    accessor: (row: any) => <StatusBadge status={row.severity} />
  },
  {
    header: 'Type',
    accessor: 'type',
    className: 'font-medium'
  },
  {
    header: 'Message',
    accessor: 'message',
    className: 'text-muted-foreground'
  },
  {
    header: 'Station',
    accessor: 'stationId'
  },
  {
    header: 'Timestamp',
    accessor: (row: any) => new Date(row.timestamp).toLocaleString()
  },
  {
    header: 'Actions',
    accessor: (row: any) =>
    <div className="flex items-center gap-2">
          {!row.isRead &&
      <button
        className="p-1.5 text-green-600 dark:text-green-500 hover:bg-green-50 dark:hover:bg-green-900/20 rounded-lg transition-colors"
        title="Mark as Read">

              <CheckCircle className="w-4 h-4" />
            </button>
      }
          <button
        className="p-1.5 text-destructive hover:bg-destructive/10 rounded-lg transition-colors"
        title="Delete">

            <Trash2 className="w-4 h-4" />
          </button>
        </div>

  }];

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-foreground">
            System Alerts & Logs
          </h1>
          <p className="text-muted-foreground">
            Critical events, warnings, and system notifications.
          </p>
        </div>

        <DataTable
          data={mockAlerts}
          columns={columns}
          searchPlaceholder="Search logs..." />

      </div>
    </DashboardLayout>);

}