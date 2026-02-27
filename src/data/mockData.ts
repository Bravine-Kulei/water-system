import { Station, OTP, Transaction, DispensingSession, Alert } from '../types';

export const mockStations: Station[] = [
{
  id: 'ST-001',
  name: 'Kibera Market Point A',
  location: 'Kibera, Nairobi',
  status: 'online',
  waterDispensedToday: 1250,
  revenueToday: 6250,
  lastHeartbeat: new Date().toISOString(),
  firmwareVersion: 'v2.1.4',
  signalStrength: 85,
  uptime: '14d 2h'
},
{
  id: 'ST-002',
  name: 'Mathare North Station',
  location: 'Mathare, Nairobi',
  status: 'idle',
  waterDispensedToday: 840,
  revenueToday: 4200,
  lastHeartbeat: new Date(Date.now() - 1000 * 60 * 2).toISOString(),
  firmwareVersion: 'v2.1.4',
  signalStrength: 72,
  uptime: '3d 5h'
},
{
  id: 'ST-003',
  name: 'Mukuru Kwa Njenga',
  location: 'Mukuru, Nairobi',
  status: 'fault',
  waterDispensedToday: 120,
  revenueToday: 600,
  lastHeartbeat: new Date(Date.now() - 1000 * 60 * 45).toISOString(),
  firmwareVersion: 'v2.1.0',
  signalStrength: 45,
  uptime: '0d 4h'
},
{
  id: 'ST-004',
  name: 'Kawangware Point B',
  location: 'Kawangware, Nairobi',
  status: 'offline',
  waterDispensedToday: 0,
  revenueToday: 0,
  lastHeartbeat: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString(),
  firmwareVersion: 'v2.0.9',
  signalStrength: 0,
  uptime: '0d 0h'
},
{
  id: 'ST-005',
  name: 'Dandora Phase 2',
  location: 'Dandora, Nairobi',
  status: 'online',
  waterDispensedToday: 2100,
  revenueToday: 10500,
  lastHeartbeat: new Date(Date.now() - 1000 * 30).toISOString(),
  firmwareVersion: 'v2.1.5',
  signalStrength: 92,
  uptime: '21d 8h'
},
{
  id: 'ST-006',
  name: 'Kayole Junction',
  location: 'Kayole, Nairobi',
  status: 'online',
  waterDispensedToday: 1850,
  revenueToday: 9250,
  lastHeartbeat: new Date(Date.now() - 1000 * 60).toISOString(),
  firmwareVersion: 'v2.1.4',
  signalStrength: 78,
  uptime: '10d 12h'
},
{
  id: 'ST-007',
  name: 'Eastleigh Section III',
  location: 'Eastleigh, Nairobi',
  status: 'idle',
  waterDispensedToday: 500,
  revenueToday: 2500,
  lastHeartbeat: new Date(Date.now() - 1000 * 60 * 5).toISOString(),
  firmwareVersion: 'v2.1.2',
  signalStrength: 65,
  uptime: '5d 3h'
},
{
  id: 'ST-008',
  name: 'Langata Women Prison',
  location: 'Langata, Nairobi',
  status: 'online',
  waterDispensedToday: 3200,
  revenueToday: 16000,
  lastHeartbeat: new Date(Date.now() - 1000 * 15).toISOString(),
  firmwareVersion: 'v2.1.5',
  signalStrength: 95,
  uptime: '45d 0h'
}];


export const mockOTPs: OTP[] = [
{
  id: 'otp-1',
  code: '****23',
  transactionId: 'QWE123RTY',
  phoneNumber: '0712***890',
  litersAllocated: 20,
  pulsesAllocated: 2000,
  status: 'active',
  attemptsUsed: 0,
  maxAttempts: 3,
  expiryTime: new Date(Date.now() + 1000 * 60 * 30).toISOString(),
  createdAt: new Date().toISOString(),
  stationId: 'ST-001'
},
{
  id: 'otp-2',
  code: '****55',
  transactionId: 'ASD456FGH',
  phoneNumber: '0723***123',
  litersAllocated: 50,
  pulsesAllocated: 5000,
  status: 'in-progress',
  attemptsUsed: 1,
  maxAttempts: 3,
  expiryTime: new Date(Date.now() + 1000 * 60 * 15).toISOString(),
  createdAt: new Date(Date.now() - 1000 * 60 * 5).toISOString(),
  stationId: 'ST-002'
},
{
  id: 'otp-3',
  code: '****99',
  transactionId: 'ZXC789VBN',
  phoneNumber: '0734***567',
  litersAllocated: 10,
  pulsesAllocated: 1000,
  status: 'used',
  attemptsUsed: 1,
  maxAttempts: 3,
  expiryTime: new Date(Date.now() - 1000 * 60 * 60).toISOString(),
  createdAt: new Date(Date.now() - 1000 * 60 * 120).toISOString(),
  stationId: 'ST-001'
},
{
  id: 'otp-4',
  code: '****11',
  transactionId: 'RTY456UIO',
  phoneNumber: '0745***999',
  litersAllocated: 100,
  pulsesAllocated: 10000,
  status: 'expired',
  attemptsUsed: 0,
  maxAttempts: 3,
  expiryTime: new Date(Date.now() - 1000 * 60 * 10).toISOString(),
  createdAt: new Date(Date.now() - 1000 * 60 * 240).toISOString()
},
{
  id: 'otp-5',
  code: '****77',
  transactionId: 'HJK789LMN',
  phoneNumber: '0756***432',
  litersAllocated: 5,
  pulsesAllocated: 500,
  status: 'revoked',
  attemptsUsed: 2,
  maxAttempts: 3,
  expiryTime: new Date(Date.now() + 1000 * 60 * 60).toISOString(),
  createdAt: new Date(Date.now() - 1000 * 60 * 10).toISOString(),
  stationId: 'ST-003'
},
{
  id: 'otp-6',
  code: '****42',
  transactionId: 'BNM123QWE',
  phoneNumber: '0767***888',
  litersAllocated: 20,
  pulsesAllocated: 2000,
  status: 'active',
  attemptsUsed: 0,
  maxAttempts: 3,
  expiryTime: new Date(Date.now() + 1000 * 60 * 45).toISOString(),
  createdAt: new Date(Date.now() - 1000 * 60 * 2).toISOString(),
  stationId: 'ST-005'
},
{
  id: 'otp-7',
  code: '****88',
  transactionId: 'VBN456RTY',
  phoneNumber: '0778***777',
  litersAllocated: 10,
  pulsesAllocated: 1000,
  status: 'used',
  attemptsUsed: 1,
  maxAttempts: 3,
  expiryTime: new Date(Date.now() - 1000 * 60 * 30).toISOString(),
  createdAt: new Date(Date.now() - 1000 * 60 * 90).toISOString(),
  stationId: 'ST-006'
},
{
  id: 'otp-8',
  code: '****33',
  transactionId: 'CXZ789UIO',
  phoneNumber: '0789***666',
  litersAllocated: 40,
  pulsesAllocated: 4000,
  status: 'in-progress',
  attemptsUsed: 2,
  maxAttempts: 3,
  expiryTime: new Date(Date.now() + 1000 * 60 * 5).toISOString(),
  createdAt: new Date(Date.now() - 1000 * 60 * 25).toISOString(),
  stationId: 'ST-008'
},
{
  id: 'otp-9',
  code: '****66',
  transactionId: 'LKJ123PAS',
  phoneNumber: '0790***555',
  litersAllocated: 15,
  pulsesAllocated: 1500,
  status: 'expired',
  attemptsUsed: 3,
  maxAttempts: 3,
  expiryTime: new Date(Date.now() - 1000 * 60 * 5).toISOString(),
  createdAt: new Date(Date.now() - 1000 * 60 * 65).toISOString(),
  stationId: 'ST-007'
},
{
  id: 'otp-10',
  code: '****21',
  transactionId: 'POIUYTREW',
  phoneNumber: '0711***444',
  litersAllocated: 25,
  pulsesAllocated: 2500,
  status: 'active',
  attemptsUsed: 0,
  maxAttempts: 3,
  expiryTime: new Date(Date.now() + 1000 * 60 * 50).toISOString(),
  createdAt: new Date(Date.now() - 1000 * 60 * 10).toISOString()
},
{
  id: 'otp-11',
  code: '****54',
  transactionId: 'MNBVCXZAS',
  phoneNumber: '0722***333',
  litersAllocated: 60,
  pulsesAllocated: 6000,
  status: 'used',
  attemptsUsed: 1,
  maxAttempts: 3,
  expiryTime: new Date(Date.now() - 1000 * 60 * 20).toISOString(),
  createdAt: new Date(Date.now() - 1000 * 60 * 80).toISOString(),
  stationId: 'ST-005'
},
{
  id: 'otp-12',
  code: '****98',
  transactionId: 'LKJHGFDSA',
  phoneNumber: '0733***222',
  litersAllocated: 5,
  pulsesAllocated: 500,
  status: 'revoked',
  attemptsUsed: 0,
  maxAttempts: 3,
  expiryTime: new Date(Date.now() + 1000 * 60 * 10).toISOString(),
  createdAt: new Date(Date.now() - 1000 * 60 * 20).toISOString()
},
{
  id: 'otp-13',
  code: '****12',
  transactionId: 'QAZWSXEDC',
  phoneNumber: '0744***111',
  litersAllocated: 30,
  pulsesAllocated: 3000,
  status: 'active',
  attemptsUsed: 0,
  maxAttempts: 3,
  expiryTime: new Date(Date.now() + 1000 * 60 * 25).toISOString(),
  createdAt: new Date(Date.now() - 1000 * 60 * 5).toISOString(),
  stationId: 'ST-008'
},
{
  id: 'otp-14',
  code: '****45',
  transactionId: 'RFVTGBYHN',
  phoneNumber: '0755***000',
  litersAllocated: 10,
  pulsesAllocated: 1000,
  status: 'in-progress',
  attemptsUsed: 1,
  maxAttempts: 3,
  expiryTime: new Date(Date.now() + 1000 * 60 * 12).toISOString(),
  createdAt: new Date(Date.now() - 1000 * 60 * 18).toISOString(),
  stationId: 'ST-006'
},
{
  id: 'otp-15',
  code: '****78',
  transactionId: 'UJMIKOLPQ',
  phoneNumber: '0766***999',
  litersAllocated: 20,
  pulsesAllocated: 2000,
  status: 'used',
  attemptsUsed: 1,
  maxAttempts: 3,
  expiryTime: new Date(Date.now() - 1000 * 60 * 40).toISOString(),
  createdAt: new Date(Date.now() - 1000 * 60 * 100).toISOString(),
  stationId: 'ST-002'
}];


export const mockTransactions: Transaction[] = [
{
  id: 'TX-001',
  mpesaCode: 'QWE123RTY',
  phoneNumber: '0712345678',
  amount: 100,
  liters: 20,
  status: 'completed',
  otpId: 'otp-1',
  stationId: 'ST-001',
  timestamp: new Date().toISOString()
},
{
  id: 'TX-002',
  mpesaCode: 'ASD456FGH',
  phoneNumber: '0723456789',
  amount: 250,
  liters: 50,
  status: 'completed',
  otpId: 'otp-2',
  stationId: 'ST-002',
  timestamp: new Date(Date.now() - 1000 * 60 * 5).toISOString()
},
{
  id: 'TX-003',
  mpesaCode: 'FAIL789XYZ',
  phoneNumber: '0734567890',
  amount: 50,
  liters: 10,
  status: 'failed',
  otpId: 'otp-failed',
  timestamp: new Date(Date.now() - 1000 * 60 * 15).toISOString()
},
{
  id: 'TX-004',
  mpesaCode: 'ZXC789VBN',
  phoneNumber: '0745678901',
  amount: 50,
  liters: 10,
  status: 'completed',
  otpId: 'otp-3',
  stationId: 'ST-001',
  timestamp: new Date(Date.now() - 1000 * 60 * 120).toISOString()
},
{
  id: 'TX-005',
  mpesaCode: 'RTY456UIO',
  phoneNumber: '0756789012',
  amount: 500,
  liters: 100,
  status: 'completed',
  otpId: 'otp-4',
  timestamp: new Date(Date.now() - 1000 * 60 * 240).toISOString()
},
{
  id: 'TX-006',
  mpesaCode: 'HJK789LMN',
  phoneNumber: '0767890123',
  amount: 25,
  liters: 5,
  status: 'completed',
  otpId: 'otp-5',
  stationId: 'ST-003',
  timestamp: new Date(Date.now() - 1000 * 60 * 10).toISOString()
},
{
  id: 'TX-007',
  mpesaCode: 'BNM123QWE',
  phoneNumber: '0778901234',
  amount: 100,
  liters: 20,
  status: 'completed',
  otpId: 'otp-6',
  stationId: 'ST-005',
  timestamp: new Date(Date.now() - 1000 * 60 * 2).toISOString()
},
{
  id: 'TX-008',
  mpesaCode: 'VBN456RTY',
  phoneNumber: '0789012345',
  amount: 50,
  liters: 10,
  status: 'completed',
  otpId: 'otp-7',
  stationId: 'ST-006',
  timestamp: new Date(Date.now() - 1000 * 60 * 90).toISOString()
},
{
  id: 'TX-009',
  mpesaCode: 'PENDING123',
  phoneNumber: '0790123456',
  amount: 200,
  liters: 40,
  status: 'pending',
  otpId: 'otp-8',
  stationId: 'ST-008',
  timestamp: new Date(Date.now() - 1000 * 60 * 1).toISOString()
},
{
  id: 'TX-010',
  mpesaCode: 'LKJ123PAS',
  phoneNumber: '0711234567',
  amount: 75,
  liters: 15,
  status: 'completed',
  otpId: 'otp-9',
  stationId: 'ST-007',
  timestamp: new Date(Date.now() - 1000 * 60 * 65).toISOString()
},
{
  id: 'TX-011',
  mpesaCode: 'POIUYTREW',
  phoneNumber: '0722345678',
  amount: 125,
  liters: 25,
  status: 'completed',
  otpId: 'otp-10',
  timestamp: new Date(Date.now() - 1000 * 60 * 10).toISOString()
},
{
  id: 'TX-012',
  mpesaCode: 'MNBVCXZAS',
  phoneNumber: '0733456789',
  amount: 300,
  liters: 60,
  status: 'completed',
  otpId: 'otp-11',
  stationId: 'ST-005',
  timestamp: new Date(Date.now() - 1000 * 60 * 80).toISOString()
}];


export const mockSessions: DispensingSession[] = [
{
  id: 'SES-001',
  otpId: 'otp-3',
  stationId: 'ST-001',
  expectedLiters: 10,
  actualLiters: 10.05,
  pulsesCounted: 1005,
  durationSeconds: 45,
  status: 'completed',
  timestamp: new Date(Date.now() - 1000 * 60 * 120).toISOString(),
  variancePercentage: 0.5
},
{
  id: 'SES-002',
  otpId: 'otp-prev',
  stationId: 'ST-003',
  expectedLiters: 20,
  actualLiters: 15.2,
  pulsesCounted: 1520,
  durationSeconds: 120,
  status: 'interrupted',
  timestamp: new Date(Date.now() - 1000 * 60 * 60 * 5).toISOString(),
  variancePercentage: 24
},
{
  id: 'SES-003',
  otpId: 'otp-7',
  stationId: 'ST-006',
  expectedLiters: 10,
  actualLiters: 9.98,
  pulsesCounted: 998,
  durationSeconds: 42,
  status: 'completed',
  timestamp: new Date(Date.now() - 1000 * 60 * 90).toISOString(),
  variancePercentage: 0.2
},
{
  id: 'SES-004',
  otpId: 'otp-11',
  stationId: 'ST-005',
  expectedLiters: 60,
  actualLiters: 60.5,
  pulsesCounted: 6050,
  durationSeconds: 280,
  status: 'completed',
  timestamp: new Date(Date.now() - 1000 * 60 * 80).toISOString(),
  variancePercentage: 0.8
},
{
  id: 'SES-005',
  otpId: 'otp-15',
  stationId: 'ST-002',
  expectedLiters: 20,
  actualLiters: 20.1,
  pulsesCounted: 2010,
  durationSeconds: 95,
  status: 'completed',
  timestamp: new Date(Date.now() - 1000 * 60 * 100).toISOString(),
  variancePercentage: 0.5
},
{
  id: 'SES-006',
  otpId: 'otp-failed-1',
  stationId: 'ST-004',
  expectedLiters: 20,
  actualLiters: 0,
  pulsesCounted: 0,
  durationSeconds: 0,
  status: 'failed',
  timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString(),
  variancePercentage: 100
},
{
  id: 'SES-007',
  otpId: 'otp-2',
  stationId: 'ST-002',
  expectedLiters: 50,
  actualLiters: 25.5,
  pulsesCounted: 2550,
  durationSeconds: 110,
  status: 'interrupted',
  timestamp: new Date(Date.now() - 1000 * 60 * 2).toISOString(),
  variancePercentage: 49
},
{
  id: 'SES-008',
  otpId: 'otp-8',
  stationId: 'ST-008',
  expectedLiters: 40,
  actualLiters: 12.0,
  pulsesCounted: 1200,
  durationSeconds: 55,
  status: 'interrupted',
  timestamp: new Date(Date.now() - 1000 * 60 * 1).toISOString(),
  variancePercentage: 70
}];


export const mockAlerts: Alert[] = [
{
  id: 'AL-001',
  type: 'Flow Error',
  message: 'No flow detected while valve open',
  severity: 'critical',
  stationId: 'ST-003',
  timestamp: new Date(Date.now() - 1000 * 60 * 30).toISOString(),
  isRead: false
},
{
  id: 'AL-002',
  type: 'OTP Warning',
  message: 'Multiple failed OTP attempts detected',
  severity: 'warning',
  stationId: 'ST-001',
  timestamp: new Date(Date.now() - 1000 * 60 * 120).toISOString(),
  isRead: true
},
{
  id: 'AL-003',
  type: 'System',
  message: 'Daily backup completed successfully',
  severity: 'info',
  timestamp: new Date(Date.now() - 1000 * 60 * 60 * 12).toISOString(),
  isRead: true
},
{
  id: 'AL-004',
  type: 'Device Offline',
  message: 'Station lost connection',
  severity: 'critical',
  stationId: 'ST-004',
  timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString(),
  isRead: false
},
{
  id: 'AL-005',
  type: 'Power Restart',
  message: 'Unexpected power cycle detected',
  severity: 'warning',
  stationId: 'ST-007',
  timestamp: new Date(Date.now() - 1000 * 60 * 60 * 2).toISOString(),
  isRead: false
},
{
  id: 'AL-006',
  type: 'Flow Error',
  message: 'Flow detected while valve closed (Leakage)',
  severity: 'critical',
  stationId: 'ST-002',
  timestamp: new Date(Date.now() - 1000 * 60 * 15).toISOString(),
  isRead: false
},
{
  id: 'AL-007',
  type: 'System',
  message: 'Firmware update successful (v2.1.5)',
  severity: 'info',
  stationId: 'ST-005',
  timestamp: new Date(Date.now() - 1000 * 60 * 60 * 48).toISOString(),
  isRead: true
},
{
  id: 'AL-008',
  type: 'OTP Warning',
  message: 'OTP expired before use',
  severity: 'info',
  stationId: 'ST-006',
  timestamp: new Date(Date.now() - 1000 * 60 * 4).toISOString(),
  isRead: true
},
{
  id: 'AL-009',
  type: 'Calibration',
  message: 'Flow sensor calibration variance > 5%',
  severity: 'warning',
  stationId: 'ST-008',
  timestamp: new Date(Date.now() - 1000 * 60 * 60 * 5).toISOString(),
  isRead: false
},
{
  id: 'AL-010',
  type: 'System',
  message: 'Admin login from new IP address',
  severity: 'info',
  timestamp: new Date(Date.now() - 1000 * 60 * 10).toISOString(),
  isRead: false
}];