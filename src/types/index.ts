export type UserRole = 'admin' | 'operator' | 'finance';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
}

export type StationStatus = 'online' | 'idle' | 'fault' | 'offline';

export interface Station {
  id: string;
  name: string;
  location: string;
  status: StationStatus;
  waterDispensedToday: number; // Liters
  revenueToday: number; // KES
  lastHeartbeat: string; // ISO timestamp
  firmwareVersion: string;
  signalStrength: number; // 0-100
  uptime: string;
}

export type OTPStatus =
'active' |
'in-progress' |
'used' |
'expired' |
'revoked';

export interface OTP {
  id: string;
  code: string; // Masked usually
  transactionId: string;
  phoneNumber: string;
  litersAllocated: number;
  pulsesAllocated: number;
  status: OTPStatus;
  attemptsUsed: number;
  maxAttempts: number;
  expiryTime: string; // ISO timestamp
  createdAt: string; // ISO timestamp
  stationId?: string;
}

export type TransactionStatus = 'completed' | 'pending' | 'failed';

export interface Transaction {
  id: string;
  mpesaCode: string;
  phoneNumber: string;
  amount: number;
  liters: number;
  status: TransactionStatus;
  otpId: string;
  stationId?: string;
  timestamp: string;
}

export type SessionStatus = 'completed' | 'interrupted' | 'failed';

export interface DispensingSession {
  id: string;
  otpId: string;
  stationId: string;
  expectedLiters: number;
  actualLiters: number;
  pulsesCounted: number;
  durationSeconds: number;
  status: SessionStatus;
  timestamp: string;
  variancePercentage: number;
}

export type AlertSeverity = 'critical' | 'warning' | 'info';

export interface Alert {
  id: string;
  type: string;
  message: string;
  severity: AlertSeverity;
  stationId?: string;
  timestamp: string;
  isRead: boolean;
}

export interface KPIMetric {
  label: string;
  value: string | number;
  trend?: number; // percentage
  trendDirection?: 'up' | 'down' | 'neutral';
  icon: React.ComponentType<any>;
  color?: string;
}