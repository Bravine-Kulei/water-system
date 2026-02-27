import React from 'react';
import { DashboardLayout } from '../components/layout/DashboardLayout';
import { DataTable } from '../components/ui/DataTable';
import { StatusBadge } from '../components/ui/StatusBadge';
import { mockStations } from '../data/mockData';
import { Eye, Settings, Power } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
export function StationsPage() {
  const navigate = useNavigate();
  const columns = [
  {
    header: 'Station ID',
    accessor: 'id',
    className: 'font-mono text-muted-foreground'
  },
  {
    header: 'Name',
    accessor: 'name',
    className: 'font-medium text-foreground'
  },
  {
    header: 'Location',
    accessor: 'location'
  },
  {
    header: 'Status',
    accessor: (row: any) => <StatusBadge status={row.status} />
  },
  {
    header: 'Water Today',
    accessor: (row: any) => `${row.waterDispensedToday} L`
  },
  {
    header: 'Revenue Today',
    accessor: (row: any) => `KES ${row.revenueToday}`
  },
  {
    header: 'Last Heartbeat',
    accessor: (row: any) => new Date(row.lastHeartbeat).toLocaleTimeString()
  },
  {
    header: 'Actions',
    accessor: (row: any) =>
    <div className="flex items-center gap-2">
          <button
        onClick={() => navigate(`/stations/${row.id}`)}
        className="p-1.5 text-primary hover:bg-primary/10 rounded-lg transition-colors"
        title="View Details">

            <Eye className="w-4 h-4" />
          </button>
          <button
        className="p-1.5 text-muted-foreground hover:bg-accent hover:text-accent-foreground rounded-lg transition-colors"
        title="Settings">

            <Settings className="w-4 h-4" />
          </button>
        </div>

  }];

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold text-foreground">
              Stations Management
            </h1>
            <p className="text-muted-foreground">
              Monitor and control all water dispensing units.
            </p>
          </div>
          <button className="bg-primary text-primary-foreground px-4 py-2 rounded-lg hover:opacity-90 transition-opacity flex items-center gap-2">
            <Power className="w-4 h-4" />
            Add New Station
          </button>
        </div>

        <DataTable
          data={mockStations}
          columns={columns}
          searchPlaceholder="Search stations by name or ID..." />

      </div>
    </DashboardLayout>);

}