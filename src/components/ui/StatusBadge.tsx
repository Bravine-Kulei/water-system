import React from 'react';
type StatusType =
'online' |
'idle' |
'fault' |
'offline' |
'active' |
'in-progress' |
'used' |
'expired' |
'revoked' |
'completed' |
'pending' |
'failed' |
'interrupted' |
'critical' |
'warning' |
'info';
interface StatusBadgeProps {
  status: StatusType | string;
  className?: string;
}
export function StatusBadge({ status, className = '' }: StatusBadgeProps) {
  const getStyles = (s: string) => {
    switch (s.toLowerCase()) {
      // Positive / Green
      case 'online':
      case 'used':
      case 'completed':
        return 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400 border-green-200 dark:border-green-800';
      // Active / Blue
      case 'active':
      case 'info':
        return 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400 border-blue-200 dark:border-blue-800';
      // Warning / Yellow
      case 'idle':
      case 'in-progress':
      case 'pending':
      case 'interrupted':
      case 'warning':
        return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400 border-yellow-200 dark:border-yellow-800';
      // Critical / Red
      case 'fault':
      case 'revoked':
      case 'failed':
      case 'critical':
        return 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400 border-red-200 dark:border-red-800';
      // Neutral / Gray
      case 'offline':
      case 'expired':
      default:
        return 'bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-400 border-gray-200 dark:border-gray-700';
    }
  };
  const getLabel = (s: string) => {
    return s.
    split('-').
    map((word) => word.charAt(0).toUpperCase() + word.slice(1)).
    join(' ');
  };
  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${getStyles(status)} ${className}`}>

      {status === 'in-progress' &&
      <span className="relative flex h-2 w-2 mr-1.5">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-yellow-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-2 w-2 bg-yellow-500"></span>
        </span>
      }
      {getLabel(status)}
    </span>);

}