import React, { useState, Component } from 'react';
import { useParams } from 'react-router-dom';
import { DashboardLayout } from '../components/layout/DashboardLayout';
import { StatusBadge } from '../components/ui/StatusBadge';
import { KPICard } from '../components/ui/KPICard';
import { ProgressBar } from '../components/ui/ProgressBar';
import { ActivityFeed } from '../components/ui/ActivityFeed';
import { AreaChartComponent } from '../components/charts/AreaChartComponent';
import { DataTable } from '../components/ui/DataTable';
import { CountdownTimer } from '../components/ui/CountdownTimer';
import { mockStations, mockOTPs, mockAlerts } from '../data/mockData';
import {
  Droplets,
  Banknote,
  Signal,
  Cpu,
  RefreshCw,
  Power,
  Settings,
  XCircle,
  Clock } from
'lucide-react';
export function StationDetailPage() {
  const { id } = useParams();
  const [activeTab, setActiveTab] = useState('overview');
  // Mock data for this specific station
  const station = mockStations.find((s) => s.id === id) || mockStations[0];
  const stationOTPs = mockOTPs.filter((otp) => otp.stationId === station.id);
  const stationAlerts = mockAlerts.filter(
    (alert) => alert.stationId === station.id
  );
  const stationActivity = [
  {
    id: '1',
    type: 'dispense' as const,
    message: 'Dispensing 20L completed',
    timestamp: new Date().toISOString()
  },
  {
    id: '2',
    type: 'otp' as const,
    message: 'OTP verified for 20L',
    timestamp: new Date(Date.now() - 1000 * 60 * 2).toISOString()
  },
  {
    id: '3',
    type: 'system' as const,
    message: 'Heartbeat received',
    timestamp: new Date(Date.now() - 1000 * 60 * 5).toISOString()
  }];

  const otpColumns = [
  {
    header: 'OTP Code',
    accessor: 'code',
    className: 'font-mono font-bold tracking-wider'
  },
  {
    header: 'Phone',
    accessor: 'phoneNumber'
  },
  {
    header: 'Allocated',
    accessor: (row: any) => `${row.litersAllocated} L`
  },
  {
    header: 'Status',
    accessor: (row: any) => <StatusBadge status={row.status} />
  },
  {
    header: 'Expiry',
    accessor: (row: any) =>
    row.status === 'active' || row.status === 'in-progress' ?
    <CountdownTimer targetDate={row.expiryTime} /> :

    <span className="text-muted-foreground text-xs">Expired</span>

  }];

  const alertColumns = [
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
    header: 'Timestamp',
    accessor: (row: any) => new Date(row.timestamp).toLocaleString()
  }];

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-card p-6 rounded-xl border border-border shadow-sm">
          <div>
            <div className="flex items-center gap-3 mb-1">
              <h1 className="text-2xl font-bold text-foreground">
                {station.name}
              </h1>
              <StatusBadge status={station.status} />
            </div>
            <div className="flex items-center gap-4 text-sm text-muted-foreground">
              <span className="flex items-center gap-1">
                <span className="font-mono bg-muted px-1.5 py-0.5 rounded text-xs">
                  {station.id}
                </span>
              </span>
              <span>{station.location}</span>
              <span>
                Last seen:{' '}
                {new Date(station.lastHeartbeat).toLocaleTimeString()}
              </span>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button className="px-4 py-2 bg-card border border-border rounded-lg hover:bg-accent hover:text-accent-foreground text-foreground font-medium text-sm flex items-center gap-2 transition-colors">
              <RefreshCw className="w-4 h-4" />
              Reset Device
            </button>
            <button className="px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:opacity-90 font-medium text-sm flex items-center gap-2 transition-opacity">
              <Settings className="w-4 h-4" />
              Configure
            </button>
          </div>
        </div>

        {/* Tabs */}
        <div className="border-b border-border">
          <nav className="-mb-px flex space-x-8 overflow-x-auto">
            {['Overview', 'Live Session', 'OTP Activity', 'Health & Logs'].map(
              (tab) =>
              <button
                key={tab}
                onClick={() => setActiveTab(tab.toLowerCase())}
                className={`
                  whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm transition-colors
                  ${activeTab === tab.toLowerCase() ? 'border-primary text-primary' : 'border-transparent text-muted-foreground hover:text-foreground hover:border-border'}
                `}>

                  {tab}
                </button>

            )}
          </nav>
        </div>

        {/* Tab Content */}
        {activeTab === 'overview' &&
        <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <KPICard
              title="Water Today"
              value={`${station.waterDispensedToday} L`}
              icon={Droplets}
              trend={5}
              trendDirection="up" />

              <KPICard
              title="Revenue Today"
              value={`KES ${station.revenueToday}`}
              icon={Banknote}
              trend={2}
              trendDirection="up" />

              <KPICard
              title="Signal Strength"
              value={`${station.signalStrength}%`}
              icon={Signal}
              trend={0}
              trendDirection="neutral" />

              <KPICard title="Uptime" value={station.uptime} icon={Cpu} />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2 bg-card rounded-xl shadow-sm border border-border p-6">
                <h3 className="font-semibold text-foreground mb-6">
                  Dispensing Volume (24h)
                </h3>
                <AreaChartComponent />
              </div>
              <div className="lg:col-span-1">
                <ActivityFeed items={stationActivity} className="h-full" />
              </div>
            </div>
          </div>
        }

        {activeTab === 'live session' &&
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-card rounded-xl shadow-sm border border-border p-8 flex flex-col items-center justify-center text-center">
              <div className="w-48 h-48 rounded-full border-8 border-primary/20 flex items-center justify-center mb-6 relative">
                <div className="absolute inset-0 rounded-full border-8 border-primary border-t-transparent animate-spin"></div>
                <div>
                  <p className="text-4xl font-bold text-foreground">12.5 L</p>
                  <p className="text-sm text-muted-foreground">of 20.0 L</p>
                </div>
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-2">
                Dispensing in Progress
              </h3>
              <p className="text-muted-foreground mb-6">
                OTP: ****23 • User: 07****8901
              </p>

              <div className="w-full max-w-md space-y-4">
                <ProgressBar value={62.5} max={100} label="Progress" />
                <div className="grid grid-cols-3 gap-4 text-sm">
                  <div className="bg-muted/50 p-3 rounded-lg">
                    <p className="text-muted-foreground">Flow Rate</p>
                    <p className="font-semibold text-foreground">12 L/min</p>
                  </div>
                  <div className="bg-muted/50 p-3 rounded-lg">
                    <p className="text-muted-foreground">Pulses</p>
                    <p className="font-semibold text-foreground">1,250</p>
                  </div>
                  <div className="bg-muted/50 p-3 rounded-lg">
                    <p className="text-muted-foreground">Time Rem.</p>
                    <p className="font-semibold text-foreground">00:45</p>
                  </div>
                </div>
              </div>

              <button className="mt-8 px-6 py-2 bg-destructive/10 text-destructive hover:bg-destructive/20 rounded-lg font-medium transition-colors flex items-center gap-2">
                <Power className="w-4 h-4" />
                Emergency Stop
              </button>
            </div>

            <div className="space-y-6">
              <div className="bg-card rounded-xl shadow-sm border border-border p-6">
                <h3 className="font-semibold text-foreground mb-4">
                  Session Details
                </h3>
                <div className="space-y-4">
                  <div className="flex justify-between py-2 border-b border-border">
                    <span className="text-muted-foreground">Session ID</span>
                    <span className="font-mono text-foreground">
                      SES-2023-892
                    </span>
                  </div>
                  <div className="flex justify-between py-2 border-b border-border">
                    <span className="text-muted-foreground">Start Time</span>
                    <span className="text-foreground">14:30:22</span>
                  </div>
                  <div className="flex justify-between py-2 border-b border-border">
                    <span className="text-muted-foreground">
                      Expected Volume
                    </span>
                    <span className="text-foreground">20.0 Liters</span>
                  </div>
                  <div className="flex justify-between py-2 border-b border-border">
                    <span className="text-muted-foreground">Valve Status</span>
                    <span className="text-green-600 dark:text-green-500 font-medium">
                      OPEN
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        }

        {activeTab === 'otp activity' &&
        <div className="space-y-4">
            <h3 className="text-lg font-semibold text-foreground">
              Recent OTPs for {station.name}
            </h3>
            <DataTable
            data={stationOTPs}
            columns={otpColumns}
            searchPlaceholder="Search OTPs..." />

          </div>
        }

        {activeTab === 'health & logs' &&
        <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-card p-4 rounded-xl border border-border">
                <p className="text-sm text-muted-foreground mb-1">
                  Firmware Version
                </p>
                <p className="text-xl font-semibold text-foreground">
                  {station.firmwareVersion}
                </p>
              </div>
              <div className="bg-card p-4 rounded-xl border border-border">
                <p className="text-sm text-muted-foreground mb-1">
                  Last Reboot
                </p>
                <p className="text-xl font-semibold text-foreground">
                  3 days ago
                </p>
                <p className="text-xs text-muted-foreground mt-1">
                  Reason: Scheduled Update
                </p>
              </div>
              <div className="bg-card p-4 rounded-xl border border-border">
                <p className="text-sm text-muted-foreground mb-1">
                  Total Errors (30d)
                </p>
                <p className="text-xl font-semibold text-foreground">
                  {stationAlerts.length}
                </p>
              </div>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-foreground mb-4">
                Device Logs & Alerts
              </h3>
              <DataTable
              data={stationAlerts}
              columns={alertColumns}
              searchPlaceholder="Search logs..." />

            </div>
          </div>
        }
      </div>
    </DashboardLayout>);

}