import React, { useEffect, useState } from 'react';
import { DashboardLayout } from '../components/layout/DashboardLayout';
import { Bell, Lock, Globe, Moon } from 'lucide-react';
export function SettingsPage() {
  const [theme, setTheme] = useState<'light' | 'dark' | 'system'>('system');
  useEffect(() => {
    // Initialize theme state from localStorage
    if (localStorage.theme === 'dark') {
      setTheme('dark');
    } else if (localStorage.theme === 'light') {
      setTheme('light');
    } else {
      setTheme('system');
    }
  }, []);
  const handleThemeChange = (newTheme: 'light' | 'dark' | 'system') => {
    setTheme(newTheme);
    if (newTheme === 'system') {
      localStorage.removeItem('theme');
      if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
        document.documentElement.classList.add('dark');
      } else {
        document.documentElement.classList.remove('dark');
      }
    } else if (newTheme === 'dark') {
      localStorage.theme = 'dark';
      document.documentElement.classList.add('dark');
    } else {
      localStorage.theme = 'light';
      document.documentElement.classList.remove('dark');
    }
  };
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Settings</h1>
          <p className="text-muted-foreground">
            General application preferences.
          </p>
        </div>

        <div className="bg-card rounded-xl shadow-sm border border-border divide-y divide-border">
          <div className="p-6 flex items-start space-x-4">
            <div className="p-2 bg-muted rounded-lg">
              <Bell className="w-6 h-6 text-muted-foreground" />
            </div>
            <div className="flex-1">
              <h3 className="text-lg font-medium text-foreground">
                Notifications
              </h3>
              <p className="text-muted-foreground text-sm mb-4">
                Manage how you receive alerts and updates.
              </p>
              <div className="space-y-2">
                <label className="flex items-center space-x-2 cursor-pointer">
                  <input
                    type="checkbox"
                    defaultChecked
                    className="rounded text-primary focus:ring-ring border-input bg-background" />

                  <span className="text-sm text-foreground">
                    Email alerts for critical faults
                  </span>
                </label>
                <label className="flex items-center space-x-2 cursor-pointer">
                  <input
                    type="checkbox"
                    defaultChecked
                    className="rounded text-primary focus:ring-ring border-input bg-background" />

                  <span className="text-sm text-foreground">
                    Daily summary reports
                  </span>
                </label>
              </div>
            </div>
          </div>

          <div className="p-6 flex items-start space-x-4">
            <div className="p-2 bg-muted rounded-lg">
              <Globe className="w-6 h-6 text-muted-foreground" />
            </div>
            <div className="flex-1">
              <h3 className="text-lg font-medium text-foreground">
                Localization
              </h3>
              <div className="mt-4 max-w-xs">
                <label className="block text-sm font-medium text-foreground mb-1">
                  Currency
                </label>
                <select className="w-full p-2 border border-input rounded-lg bg-background text-foreground focus:ring-ring">
                  <option>KES (Kenyan Shilling)</option>
                  <option>USD (US Dollar)</option>
                </select>
              </div>
            </div>
          </div>

          <div className="p-6 flex items-start space-x-4">
            <div className="p-2 bg-muted rounded-lg">
              <Moon className="w-6 h-6 text-muted-foreground" />
            </div>
            <div className="flex-1">
              <h3 className="text-lg font-medium text-foreground">
                Appearance
              </h3>
              <p className="text-muted-foreground text-sm mb-4">
                Customize the look and feel.
              </p>
              <div className="flex items-center space-x-4">
                <button
                  onClick={() => handleThemeChange('light')}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${theme === 'light' ? 'bg-primary text-primary-foreground' : 'bg-muted text-foreground hover:bg-accent'}`}>

                  Light
                </button>
                <button
                  onClick={() => handleThemeChange('dark')}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${theme === 'dark' ? 'bg-primary text-primary-foreground' : 'bg-muted text-foreground hover:bg-accent'}`}>

                  Dark
                </button>
                <button
                  onClick={() => handleThemeChange('system')}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${theme === 'system' ? 'bg-primary text-primary-foreground' : 'bg-muted text-foreground hover:bg-accent'}`}>

                  System
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>);

}