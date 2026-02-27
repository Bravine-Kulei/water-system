import React from 'react';
import { DashboardLayout } from '../components/layout/DashboardLayout';
import { DataTable } from '../components/ui/DataTable';
import { StatusBadge } from '../components/ui/StatusBadge';
import { CountdownTimer } from '../components/ui/CountdownTimer';
import { mockOTPs } from '../data/mockData';
import { RefreshCw, XCircle, Clock } from 'lucide-react';
export function OTPManagementPage() {
  const columns = [
  {
    header: 'OTP Code',
    accessor: 'code',
    className: 'font-mono font-bold tracking-wider'
  },
  {
    header: 'Transaction ID',
    accessor: 'transactionId',
    className: 'font-mono text-xs text-muted-foreground'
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
    header: 'Attempts',
    accessor: (row: any) => `${row.attemptsUsed}/${row.maxAttempts}`
  },
  {
    header: 'Expiry',
    accessor: (row: any) =>
    row.status === 'active' || row.status === 'in-progress' ?
    <CountdownTimer targetDate={row.expiryTime} /> :

    <span className="text-muted-foreground text-xs">Expired</span>

  },
  {
    header: 'Actions',
    accessor: (row: any) =>
    <div className="flex items-center gap-2">
          {row.status === 'active' &&
      <>
              <button
          className="p-1.5 text-destructive hover:bg-destructive/10 rounded-lg transition-colors"
          title="Revoke OTP">

                <XCircle className="w-4 h-4" />
              </button>
              <button
          className="p-1.5 text-primary hover:bg-primary/10 rounded-lg transition-colors"
          title="Extend Time">

                <Clock className="w-4 h-4" />
              </button>
            </>
      }
          {(row.status === 'expired' || row.status === 'revoked') &&
      <button
        className="p-1.5 text-green-600 dark:text-green-500 hover:bg-green-50 dark:hover:bg-green-900/20 rounded-lg transition-colors"
        title="Reissue OTP">

              <RefreshCw className="w-4 h-4" />
            </button>
      }
        </div>

  }];

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-foreground">OTP Management</h1>
          <p className="text-muted-foreground">
            Real-time tracking and control of dispensing codes.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          <div className="bg-primary/10 p-4 rounded-xl border border-primary/20">
            <h3 className="text-primary font-medium">Active OTPs</h3>
            <p className="text-2xl font-bold text-foreground">24</p>
          </div>
          <div className="bg-yellow-500/10 p-4 rounded-xl border border-yellow-500/20">
            <h3 className="text-yellow-600 dark:text-yellow-500 font-medium">
              In Progress
            </h3>
            <p className="text-2xl font-bold text-foreground">5</p>
          </div>
          <div className="bg-green-500/10 p-4 rounded-xl border border-green-500/20">
            <h3 className="text-green-600 dark:text-green-500 font-medium">
              Used Today
            </h3>
            <p className="text-2xl font-bold text-foreground">142</p>
          </div>
          <div className="bg-destructive/10 p-4 rounded-xl border border-destructive/20">
            <h3 className="text-destructive font-medium">Expired/Failed</h3>
            <p className="text-2xl font-bold text-foreground">8</p>
          </div>
        </div>

        <DataTable
          data={mockOTPs}
          columns={columns}
          searchPlaceholder="Search by OTP, Phone, or Transaction ID..." />

      </div>
    </DashboardLayout>);

}