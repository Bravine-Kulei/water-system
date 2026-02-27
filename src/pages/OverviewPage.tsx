import React, { Component } from 'react';
import { DashboardLayout } from '../components/layout/DashboardLayout';
import { KPICard } from '../components/ui/KPICard';
import { ActivityFeed } from '../components/ui/ActivityFeed';
import { AreaChartComponent } from '../components/charts/AreaChartComponent';
import { StatusBadge } from '../components/ui/StatusBadge';
import {
  Droplets,
  Banknote,
  CreditCard,
  Key,
  Radio,
  AlertTriangle } from
'lucide-react';
import { mockStations } from '../data/mockData';
export function OverviewPage() {
  const activityItems = [
  {
    id: '1',
    type: 'dispense' as const,
    message: 'Dispensing started at Kibera Point A',
    timestamp: new Date().toISOString(),
    stationName: 'Kibera Point A'
  },
  {
    id: '2',
    type: 'otp' as const,
    message: 'New OTP generated for 20L',
    timestamp: new Date(Date.now() - 1000 * 60 * 5).toISOString()
  },
  {
    id: '3',
    type: 'alert' as const,
    message: 'Flow sensor warning at Mukuru',
    timestamp: new Date(Date.now() - 1000 * 60 * 15).toISOString(),
    stationName: 'Mukuru Kwa Njenga'
  },
  {
    id: '4',
    type: 'system' as const,
    message: 'System backup completed',
    timestamp: new Date(Date.now() - 1000 * 60 * 60).toISOString()
  }];

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-foreground">
            Dashboard Overview
          </h1>
          <p className="text-muted-foreground">
            Real-time monitoring of water dispensing operations.
          </p>
        </div>

        {/* KPI Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
          <KPICard
            title="Water Dispensed"
            value="12,450 L"
            icon={Droplets}
            trend={12}
            trendDirection="up" />

          <KPICard
            title="Total Revenue"
            value="KES 45,200"
            icon={Banknote}
            trend={8}
            trendDirection="up" />

          <KPICard
            title="Transactions"
            value="142"
            icon={CreditCard}
            trend={5}
            trendDirection="up" />

          <KPICard
            title="Active OTPs"
            value="24"
            icon={Key}
            trend={2}
            trendDirection="down" />

          <KPICard
            title="Active Stations"
            value="8/10"
            icon={Radio}
            trend={0}
            trendDirection="neutral" />

          <KPICard
            title="System Alerts"
            value="3"
            icon={AlertTriangle}
            trend={1}
            trendDirection="up"
            className="border-destructive/20 bg-destructive/5" />

        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Chart */}
          <div className="lg:col-span-2 bg-card rounded-xl shadow-sm border border-border p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="font-semibold text-foreground">
                Water Dispensing Trends (Today)
              </h3>
              <select className="text-sm border-input rounded-lg bg-background text-foreground focus:ring-ring">
                <option>Last 24 Hours</option>
                <option>Last 7 Days</option>
                <option>Last 30 Days</option>
              </select>
            </div>
            <AreaChartComponent />
          </div>

          {/* Activity Feed */}
          <div className="lg:col-span-1">
            <ActivityFeed items={activityItems} className="h-full" />
          </div>
        </div>

        {/* Station Status Grid */}
        <div>
          <h3 className="font-semibold text-foreground mb-4">Station Status</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {mockStations.map((station) =>
            <div
              key={station.id}
              className="bg-card p-4 rounded-xl border border-border shadow-sm hover:shadow-md transition-shadow cursor-pointer">

                <div className="flex justify-between items-start mb-3">
                  <h4 className="font-medium text-foreground truncate pr-2">
                    {station.name}
                  </h4>
                  <StatusBadge status={station.status} />
                </div>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between text-muted-foreground">
                    <span>Dispensed</span>
                    <span className="font-medium text-foreground">
                      {station.waterDispensedToday} L
                    </span>
                  </div>
                  <div className="flex justify-between text-muted-foreground">
                    <span>Revenue</span>
                    <span className="font-medium text-foreground">
                      KES {station.revenueToday}
                    </span>
                  </div>
                  <div className="flex justify-between text-muted-foreground">
                    <span>Last Seen</span>
                    <span className="text-xs">
                      {new Date(station.lastHeartbeat).toLocaleTimeString()}
                    </span>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </DashboardLayout>);

}