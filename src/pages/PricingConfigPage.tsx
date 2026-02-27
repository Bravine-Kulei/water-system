import React from 'react';
import { DashboardLayout } from '../components/layout/DashboardLayout';
import { Save, RefreshCw } from 'lucide-react';
export function PricingConfigPage() {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold text-foreground">
              Pricing & Configuration
            </h1>
            <p className="text-muted-foreground">
              Manage water prices, OTP settings, and system limits.
            </p>
          </div>
          <button className="bg-primary text-primary-foreground px-4 py-2 rounded-lg hover:opacity-90 transition-opacity flex items-center gap-2">
            <Save className="w-4 h-4" />
            Save Changes
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Pricing Section */}
          <div className="bg-card p-6 rounded-xl border border-border shadow-sm">
            <h3 className="text-lg font-semibold text-foreground mb-4 border-b border-border pb-2">
              Water Pricing
            </h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-foreground mb-1">
                  Price per Liter (KES)
                </label>
                <input
                  type="number"
                  defaultValue={5}
                  className="w-full p-2 border border-input rounded-lg bg-background text-foreground focus:ring-2 focus:ring-ring" />

                <p className="text-xs text-muted-foreground mt-1">
                  Base price for all stations unless overridden.
                </p>
              </div>
              <div>
                <label className="block text-sm font-medium text-foreground mb-1">
                  Minimum Transaction (KES)
                </label>
                <input
                  type="number"
                  defaultValue={10}
                  className="w-full p-2 border border-input rounded-lg bg-background text-foreground focus:ring-2 focus:ring-ring" />

              </div>
            </div>
          </div>

          {/* OTP Settings */}
          <div className="bg-card p-6 rounded-xl border border-border shadow-sm">
            <h3 className="text-lg font-semibold text-foreground mb-4 border-b border-border pb-2">
              OTP Configuration
            </h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-foreground mb-1">
                  OTP Expiry Time (Minutes)
                </label>
                <input
                  type="number"
                  defaultValue={30}
                  className="w-full p-2 border border-input rounded-lg bg-background text-foreground focus:ring-2 focus:ring-ring" />

              </div>
              <div>
                <label className="block text-sm font-medium text-foreground mb-1">
                  Max Retry Attempts
                </label>
                <input
                  type="number"
                  defaultValue={3}
                  className="w-full p-2 border border-input rounded-lg bg-background text-foreground focus:ring-2 focus:ring-ring" />

              </div>
            </div>
          </div>

          {/* Calibration */}
          <div className="bg-card p-6 rounded-xl border border-border shadow-sm">
            <h3 className="text-lg font-semibold text-foreground mb-4 border-b border-border pb-2">
              Flow Calibration
            </h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-foreground mb-1">
                  Pulses per Liter
                </label>
                <input
                  type="number"
                  defaultValue={450}
                  className="w-full p-2 border border-input rounded-lg bg-background text-foreground focus:ring-2 focus:ring-ring" />

                <p className="text-xs text-muted-foreground mt-1">
                  Standard calibration value for flow sensors.
                </p>
              </div>
              <button className="w-full py-2 bg-muted text-foreground rounded-lg hover:bg-accent hover:text-accent-foreground transition-colors flex items-center justify-center gap-2">
                <RefreshCw className="w-4 h-4" />
                Push Calibration to All Devices
              </button>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>);

}