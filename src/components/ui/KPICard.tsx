import React, { Component } from 'react';
import { ArrowUpIcon, ArrowDownIcon, MinusIcon } from 'lucide-react';
interface KPICardProps {
  title: string;
  value: string | number;
  icon: ComponentType<any>;
  trend?: number;
  trendDirection?: 'up' | 'down' | 'neutral';
  trendLabel?: string;
  className?: string;
}
export function KPICard({
  title,
  value,
  icon: Icon,
  trend,
  trendDirection,
  trendLabel = 'vs last period',
  className = ''
}: KPICardProps) {
  return (
    <div
      className={`bg-card rounded-xl shadow-sm border border-border p-6 ${className}`}>

      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-medium text-muted-foreground">{title}</h3>
        <div className="p-2 bg-primary/10 rounded-lg">
          <Icon className="w-5 h-5 text-primary" />
        </div>
      </div>

      <div className="flex items-baseline space-x-2">
        <h2 className="text-3xl font-bold text-foreground">{value}</h2>
      </div>

      {trend !== undefined &&
      <div className="mt-2 flex items-center text-sm">
          {trendDirection === 'up' &&
        <ArrowUpIcon className="w-4 h-4 text-green-500 mr-1" />
        }
          {trendDirection === 'down' &&
        <ArrowDownIcon className="w-4 h-4 text-red-500 mr-1" />
        }
          {trendDirection === 'neutral' &&
        <MinusIcon className="w-4 h-4 text-muted-foreground mr-1" />
        }

          <span
          className={`font-medium ${trendDirection === 'up' ? 'text-green-600 dark:text-green-500' : trendDirection === 'down' ? 'text-red-600 dark:text-red-500' : 'text-muted-foreground'}`}>

            {Math.abs(trend)}%
          </span>
          <span className="text-muted-foreground ml-1">{trendLabel}</span>
        </div>
      }
    </div>);

}