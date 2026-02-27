import React from 'react';
import { DashboardLayout } from '../components/layout/DashboardLayout';
import { DataTable } from '../components/ui/DataTable';
import { StatusBadge } from '../components/ui/StatusBadge';
import { mockStations } from '../data/mockData';
import { Wifi, Battery, AlertTriangle } from 'lucide-react';
export function DevicesHealthPage() {
  const columns = [
  {
    header: 'Device ID',
    accessor: 'id',
    className: 'font-mono'
  },
  {
    header: 'Location',
    accessor: 'location'
  },
  {
    header: 'Firmware',
    accessor: 'firmwareVersion'
  },
  {
    header: 'Signal',
    accessor: (row: any) =>
    <div className="flex items-center gap-2">
          <Wifi
        className={`w-4 h-4 ${row.signalStrength > 70 ? 'text-green-500' : row.signalStrength > 30 ? 'text-yellow-500' : 'text-red-500'}`} />

          <span>{row.signalStrength}%</span>
        </div>

  },
  {
    header: 'Uptime',
    accessor: 'uptime'
  },
  {
    header: 'Status',
    accessor: (row: any) => <StatusBadge status={row.status} />
  },
  {
    header: 'Last Heartbeat',
    accessor: (row: any) => new Date(row.lastHeartbeat).toLocaleTimeString()
  }];

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-foreground">
            Devices & Health
          </h1>
          <p className="text-muted-foreground">
            Hardware status, firmware versions, and connectivity.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <div className="bg-green-500/10 p-4 rounded-xl border border-green-500/20 flex items-center gap-4">
            <div className="p-3 bg-green-500/20 rounded-full">
              <Wifi className="w-6 h-6 text-green-600 dark:text-green-500" />
            </div>
            <div>
              <p className="text-sm text-green-700 dark:text-green-400 font-medium">
                Online Devices
              </p>
              <p className="text-2xl font-bold text-foreground">8/10</p>
            </div>
          </div>
          <div className="bg-yellow-500/10 p-4 rounded-xl border border-yellow-500/20 flex items-center gap-4">
            <div className="p-3 bg-yellow-500/20 rounded-full">
              <Battery className="w-6 h-6 text-yellow-600 dark:text-yellow-500" />
            </div>
            <div>
              <p className="text-sm text-yellow-700 dark:text-yellow-400 font-medium">
                Power Issues
              </p>
              <p className="text-2xl font-bold text-foreground">1</p>
            </div>
          </div>
          <div className="bg-destructive/10 p-4 rounded-xl border border-destructive/20 flex items-center gap-4">
            <div className="p-3 bg-destructive/20 rounded-full">
              <AlertTriangle className="w-6 h-6 text-destructive" />
            </div>
            <div>
              <p className="text-sm text-destructive font-medium">
                Critical Faults
              </p>
              <p className="text-2xl font-bold text-foreground">1</p>
            </div>
          </div>
        </div>

        <DataTable
          data={mockStations}
          columns={columns}
          searchPlaceholder="Search devices..." />

      </div>
    </DashboardLayout>);

}