import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { OverviewPage } from './pages/OverviewPage';
import { StationsPage } from './pages/StationsPage';
import { StationDetailPage } from './pages/StationDetailPage';
import { OTPManagementPage } from './pages/OTPManagementPage';
import { TransactionsPage } from './pages/TransactionsPage';
import { DispensingSessionsPage } from './pages/DispensingSessionsPage';
import { AnalyticsPage } from './pages/AnalyticsPage';
import { AlertsLogsPage } from './pages/AlertsLogsPage';
import { PricingConfigPage } from './pages/PricingConfigPage';
import { DevicesHealthPage } from './pages/DevicesHealthPage';
import { UsersRolesPage } from './pages/UsersRolesPage';
import { SettingsPage } from './pages/SettingsPage';
export function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<OverviewPage />} />
        <Route path="/stations" element={<StationsPage />} />
        <Route path="/stations/:id" element={<StationDetailPage />} />
        <Route path="/otp" element={<OTPManagementPage />} />
        <Route path="/transactions" element={<TransactionsPage />} />
        <Route path="/sessions" element={<DispensingSessionsPage />} />
        <Route path="/analytics" element={<AnalyticsPage />} />
        <Route path="/alerts" element={<AlertsLogsPage />} />
        <Route path="/pricing" element={<PricingConfigPage />} />
        <Route path="/devices" element={<DevicesHealthPage />} />
        <Route path="/users" element={<UsersRolesPage />} />
        <Route path="/settings" element={<SettingsPage />} />
      </Routes>
    </Router>);

}