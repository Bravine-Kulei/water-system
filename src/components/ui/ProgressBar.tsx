import React from 'react';
interface ProgressBarProps {
  value: number;
  max: number;
  label?: string;
  showValue?: boolean;
  color?: 'blue' | 'green' | 'yellow' | 'red';
  className?: string;
}
export function ProgressBar({
  value,
  max,
  label,
  showValue = true,
  color = 'blue',
  className = ''
}: ProgressBarProps) {
  const percentage = Math.min(Math.max(value / max * 100, 0), 100);
  const colorClasses = {
    blue: 'bg-blue-600 dark:bg-blue-500',
    green: 'bg-green-600 dark:bg-green-500',
    yellow: 'bg-yellow-500 dark:bg-yellow-400',
    red: 'bg-red-600 dark:bg-red-500'
  };
  return (
    <div className={`w-full ${className}`}>
      {(label || showValue) &&
      <div className="flex justify-between mb-1">
          {label &&
        <span className="text-sm font-medium text-muted-foreground">
              {label}
            </span>
        }
          {showValue &&
        <span className="text-sm font-medium text-muted-foreground">
              {Math.round(percentage)}%
            </span>
        }
        </div>
      }
      <div className="w-full bg-muted rounded-full h-2.5 overflow-hidden">
        <div
          className={`h-2.5 rounded-full transition-all duration-500 ease-out ${colorClasses[color]}`}
          style={{
            width: `${percentage}%`
          }}>
        </div>
      </div>
    </div>);

}