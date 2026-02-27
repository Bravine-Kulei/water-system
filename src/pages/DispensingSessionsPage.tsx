import React from 'react';
import { DashboardLayout } from '../components/layout/DashboardLayout';
import { DataTable } from '../components/ui/DataTable';
import { StatusBadge } from '../components/ui/StatusBadge';
import { mockSessions } from '../data/mockData';
import { AlertTriangle } from 'lucide-react';
export function DispensingSessionsPage() {
  const columns = [
  {
    header: 'Session ID',
    accessor: 'id',
    className: 'font-mono text-xs text-muted-foreground'
  },
  {
    header: 'Station',
    accessor: 'stationId'
  },
  {
    header: 'Expected',
    accessor: (row: any) => `${row.expectedLiters} L`
  },
  {
    header: 'Actual',
    accessor: (row: any) => `${row.actualLiters} L`
  },
  {
    header: 'Variance',
    accessor: (row: any) =>
    <span
      className={`font-medium ${row.variancePercentage > 2 ? 'text-destructive' : 'text-green-600 dark:text-green-500'}`}>

          {row.variancePercentage}%
          {row.variancePercentage > 2 &&
      <AlertTriangle className="w-3 h-3 inline ml-1" />
      }
        </span>

  },
  {
    header: 'Pulses',
    accessor: 'pulsesCounted'
  },
  {
    header: 'Duration',
    accessor: (row: any) => `${row.durationSeconds}s`
  },
  {
    header: 'Status',
    accessor: (row: any) => <StatusBadge status={row.status} />
  },
  {
    header: 'Timestamp',
    accessor: (row: any) => new Date(row.timestamp).toLocaleString()
  }];

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-foreground">
            Dispensing Sessions
          </h1>
          <p className="text-muted-foreground">
            Detailed logs of every water dispensing event.
          </p>
        </div>

        <DataTable
          data={mockSessions}
          columns={columns}
          searchPlaceholder="Search by Session ID or Station..." />

      </div>
    </DashboardLayout>);

}