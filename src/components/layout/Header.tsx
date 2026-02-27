import React, { useEffect, useState } from 'react';
import { Bell, Search, User, Moon, Sun, Menu } from 'lucide-react';
interface HeaderProps {
  onMenuClick: () => void;
}
export function Header({ onMenuClick }: HeaderProps) {
  const [isDark, setIsDark] = useState(false);
  useEffect(() => {
    // Check initial theme
    if (
    localStorage.theme === 'dark' ||
    !('theme' in localStorage) &&
    window.matchMedia('(prefers-color-scheme: dark)').matches)
    {
      setIsDark(true);
      document.documentElement.classList.add('dark');
    } else {
      setIsDark(false);
      document.documentElement.classList.remove('dark');
    }
  }, []);
  const toggleTheme = () => {
    if (isDark) {
      document.documentElement.classList.remove('dark');
      localStorage.theme = 'light';
      setIsDark(false);
    } else {
      document.documentElement.classList.add('dark');
      localStorage.theme = 'dark';
      setIsDark(true);
    }
  };
  return (
    <header className="h-16 bg-card border-b border-border flex items-center justify-between px-4 md:px-6 fixed top-0 right-0 left-0 md:left-64 z-20">
      <div className="flex items-center flex-1 gap-4">
        <button
          className="md:hidden p-2 text-muted-foreground hover:bg-accent rounded-lg"
          onClick={onMenuClick}>

          <Menu className="w-5 h-5" />
        </button>

        <div className="relative w-full max-w-md hidden md:block">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search stations, transactions, or OTPs..."
            className="w-full pl-10 pr-4 py-2 bg-muted border-none rounded-lg text-sm focus:ring-2 focus:ring-ring text-foreground" />

        </div>
      </div>

      <div className="flex items-center space-x-2 md:space-x-4">
        <div className="hidden sm:flex items-center space-x-2 mr-2">
          <select className="bg-transparent text-sm font-medium text-muted-foreground border-none focus:ring-0 cursor-pointer">
            <option>All Stations</option>
            <option>Kibera Point A</option>
            <option>Mathare North</option>
          </select>
        </div>

        <button
          onClick={toggleTheme}
          className="p-2 text-muted-foreground hover:bg-accent rounded-full transition-colors"
          title="Toggle theme">

          {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
        </button>

        <button className="p-2 text-muted-foreground hover:bg-accent rounded-full transition-colors relative">
          <Bell className="w-5 h-5" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-destructive rounded-full border-2 border-card"></span>
        </button>

        <div className="h-8 w-px bg-border mx-1 md:mx-2"></div>

        <div className="flex items-center space-x-3 cursor-pointer">
          <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
            <User className="w-4 h-4 text-primary" />
          </div>
          <div className="hidden md:block">
            <p className="text-sm font-medium text-foreground">Admin User</p>
            <p className="text-xs text-muted-foreground">Super Admin</p>
          </div>
        </div>
      </div>
    </header>);

}