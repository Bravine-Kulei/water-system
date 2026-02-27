import React from 'react';
import { DashboardLayout } from '../components/layout/DashboardLayout';
import { DataTable } from '../components/ui/DataTable';
import { StatusBadge } from '../components/ui/StatusBadge';
import { mockTransactions } from '../data/mockData';
import { Download, FileText } from 'lucide-react';
export function TransactionsPage() {
  const columns = [
  {
    header: 'Transaction ID',
    accessor: 'mpesaCode',
    className: 'font-mono font-medium'
  },
  {
    header: 'Phone',
    accessor: 'phoneNumber'
  },
  {
    header: 'Amount',
    accessor: (row: any) => `KES ${row.amount}`
  },
  {
    header: 'Liters',
    accessor: (row: any) => `${row.liters} L`
  },
  {
    header: 'Status',
    accessor: (row: any) => <StatusBadge status={row.status} />
  },
  {
    header: 'Station',
    accessor: 'stationId'
  },
  {
    header: 'Timestamp',
    accessor: (row: any) => new Date(row.timestamp).toLocaleString()
  }];

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold text-foreground">Transactions</h1>
            <p className="text-muted-foreground">
              M-Pesa payment records and reconciliation.
            </p>
          </div>
          <div className="flex gap-2">
            <button className="px-4 py-2 border border-border bg-card rounded-lg hover:bg-accent hover:text-accent-foreground flex items-center gap-2 text-sm font-medium transition-colors">
              <FileText className="w-4 h-4" />
              Export PDF
            </button>
            <button className="px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:opacity-90 flex items-center gap-2 text-sm font-medium transition-opacity">
              <Download className="w-4 h-4" />
              Export CSV
            </button>
          </div>
        </div>

        <DataTable
          data={mockTransactions}
          columns={columns}
          searchPlaceholder="Search by M-Pesa Code or Phone..." />

      </div>
    </DashboardLayout>);

}