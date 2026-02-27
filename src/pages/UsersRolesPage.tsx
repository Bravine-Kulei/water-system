import React from 'react';
import { DashboardLayout } from '../components/layout/DashboardLayout';
import { DataTable } from '../components/ui/DataTable';
import { UserPlus, Shield } from 'lucide-react';
export function UsersRolesPage() {
  const users = [
  {
    id: 1,
    name: 'Admin User',
    email: 'admin@hydrosmart.com',
    role: 'Admin',
    lastActive: '2 mins ago'
  },
  {
    id: 2,
    name: 'John Doe',
    email: 'john@hydrosmart.com',
    role: 'Operator',
    lastActive: '1 hour ago'
  },
  {
    id: 3,
    name: 'Jane Smith',
    email: 'jane@hydrosmart.com',
    role: 'Finance',
    lastActive: '1 day ago'
  },
  {
    id: 4,
    name: 'Michael Johnson',
    email: 'michael@hydrosmart.com',
    role: 'Operator',
    lastActive: '3 hours ago'
  },
  {
    id: 5,
    name: 'Sarah Williams',
    email: 'sarah@hydrosmart.com',
    role: 'Admin',
    lastActive: '5 mins ago'
  },
  {
    id: 6,
    name: 'David Brown',
    email: 'david@hydrosmart.com',
    role: 'Operator',
    lastActive: '2 days ago'
  }];

  const columns = [
  {
    header: 'Name',
    accessor: 'name',
    className: 'font-medium'
  },
  {
    header: 'Email',
    accessor: 'email'
  },
  {
    header: 'Role',
    accessor: (row: any) =>
    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-primary/10 text-primary">
          {row.role}
        </span>

  },
  {
    header: 'Last Active',
    accessor: 'lastActive'
  },
  {
    header: 'Actions',
    accessor: () =>
    <button className="text-primary hover:underline text-sm">Edit</button>

  }];

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold text-foreground">
              Users & Roles
            </h1>
            <p className="text-muted-foreground">
              Manage access control and permissions.
            </p>
          </div>
          <button className="bg-primary text-primary-foreground px-4 py-2 rounded-lg hover:opacity-90 transition-opacity flex items-center gap-2">
            <UserPlus className="w-4 h-4" />
            Invite User
          </button>
        </div>

        <DataTable
          data={users}
          columns={columns}
          searchPlaceholder="Search users..." />

      </div>
    </DashboardLayout>);

}