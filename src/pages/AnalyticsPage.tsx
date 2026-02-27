import React, { Component } from 'react';
import { DashboardLayout } from '../components/layout/DashboardLayout';
import { AreaChartComponent } from '../components/charts/AreaChartComponent';
import { BarChartComponent } from '../components/charts/BarChartComponent';
import { KPICard } from '../components/ui/KPICard';
import { Droplets, TrendingUp, Clock, AlertOctagon } from 'lucide-react';
export function AnalyticsPage() {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold text-foreground">
              Analytics & Reports
            </h1>
            <p className="text-muted-foreground">
              Deep dive into system performance and revenue.
            </p>
          </div>
          <div className="flex gap-2">
            <select className="bg-card border border-border rounded-lg px-4 py-2 text-sm text-foreground focus:ring-ring">
              <option>Last 7 Days</option>
              <option>Last 30 Days</option>
              <option>This Month</option>
              <option>Last Quarter</option>
            </select>
            <button className="bg-primary text-primary-foreground px-4 py-2 rounded-lg text-sm font-medium hover:opacity-90 transition-opacity">
              Generate Report
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <KPICard
            title="Avg. Daily Volume"
            value="14,250 L"
            icon={Droplets}
            trend={5}
            trendDirection="up" />

          <KPICard
            title="Revenue Growth"
            value="+12.5%"
            icon={TrendingUp}
            trend={12}
            trendDirection="up" />

          <KPICard
            title="Avg. Dispense Time"
            value="45s"
            icon={Clock}
            trend={2}
            trendDirection="down"
            trendLabel="faster" />

          <KPICard
            title="Failure Rate"
            value="0.8%"
            icon={AlertOctagon}
            trend={0.2}
            trendDirection="down"
            trendLabel="improved" />

        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-card p-6 rounded-xl border border-border shadow-sm">
            <h3 className="font-semibold text-foreground mb-6">
              Revenue per Station
            </h3>
            <BarChartComponent />
          </div>
          <div className="bg-card p-6 rounded-xl border border-border shadow-sm">
            <h3 className="font-semibold text-foreground mb-6">
              Total Water Dispensed Trend
            </h3>
            <AreaChartComponent />
          </div>
        </div>
      </div>
    </DashboardLayout>);

}