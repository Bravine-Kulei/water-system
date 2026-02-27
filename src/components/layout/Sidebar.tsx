import React from 'react';
import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard,
  MapPin,
  Key,
  CreditCard,
  Droplets,
  BarChart3,
  Bell,
  Settings,
  Users,
  Cpu,
  DollarSign,
  LogOut,
  X } from
'lucide-react';
interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}
export function Sidebar({ isOpen, onClose }: SidebarProps) {
  const navItems = [
  {
    label: 'Overview',
    path: '/',
    icon: LayoutDashboard,
    end: true
  },
  {
    label: 'Stations',
    path: '/stations',
    icon: MapPin
  },
  {
    label: 'OTP Management',
    path: '/otp',
    icon: Key
  },
  {
    label: 'Transactions',
    path: '/transactions',
    icon: CreditCard
  },
  {
    label: 'Dispensing Sessions',
    path: '/sessions',
    icon: Droplets
  },
  {
    label: 'Analytics',
    path: '/analytics',
    icon: BarChart3
  },
  {
    label: 'Alerts & Logs',
    path: '/alerts',
    icon: Bell
  },
  {
    label: 'Pricing & Config',
    path: '/pricing',
    icon: DollarSign
  },
  {
    label: 'Devices & Health',
    path: '/devices',
    icon: Cpu
  },
  {
    label: 'Users & Roles',
    path: '/users',
    icon: Users
  },
  {
    label: 'Settings',
    path: '/settings',
    icon: Settings
  }];

  return (
    <>
      {/* Mobile Backdrop */}
      {isOpen &&
      <div
        className="fixed inset-0 bg-black/50 z-40 md:hidden"
        onClick={onClose} />

      }

      {/* Sidebar */}
      <aside
        className={`
        fixed left-0 top-0 z-50 h-screen w-64 flex flex-col
        bg-card border-r border-border transition-transform duration-300 ease-in-out
        ${isOpen ? 'translate-x-0' : '-translate-x-full'}
        md:translate-x-0
      `}>

        <div className="p-6 border-b border-border flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <Droplets className="w-5 h-5 text-primary-foreground" />
            </div>
            <span className="text-xl font-bold text-foreground">
              HydroSmart
            </span>
          </div>
          <button
            className="md:hidden p-2 text-muted-foreground hover:bg-accent rounded-lg"
            onClick={onClose}>

            <X className="w-5 h-5" />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto py-4 px-3 space-y-1">
          {navItems.map((item) =>
          <NavLink
            key={item.path}
            to={item.path}
            end={item.end}
            onClick={() => {
              if (window.innerWidth < 768) onClose();
            }}
            className={({ isActive }) => `
                flex items-center px-3 py-2.5 rounded-lg text-sm font-medium transition-colors
                ${isActive ? 'bg-primary text-primary-foreground' : 'text-muted-foreground hover:bg-accent hover:text-accent-foreground'}
              `}>

              <item.icon className="w-5 h-5 mr-3" />
              {item.label}
            </NavLink>
          )}
        </nav>

        <div className="p-4 border-t border-border">
          <button className="flex items-center w-full px-3 py-2 text-sm font-medium text-destructive hover:bg-destructive/10 rounded-lg transition-colors">
            <LogOut className="w-5 h-5 mr-3" />
            Sign Out
          </button>
        </div>
      </aside>
    </>);

}