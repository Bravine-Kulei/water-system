import React from 'react';
import { Droplets, Key, AlertTriangle, CheckCircle } from 'lucide-react';
interface ActivityItem {
  id: string;
  type: 'dispense' | 'otp' | 'alert' | 'system';
  message: string;
  timestamp: string;
  stationName?: string;
}
interface ActivityFeedProps {
  items: ActivityItem[];
  className?: string;
}
export function ActivityFeed({ items, className = '' }: ActivityFeedProps) {
  const getIcon = (type: string) => {
    switch (type) {
      case 'dispense':
        return <Droplets className="w-4 h-4 text-blue-500" />;
      case 'otp':
        return <Key className="w-4 h-4 text-yellow-500" />;
      case 'alert':
        return <AlertTriangle className="w-4 h-4 text-red-500" />;
      default:
        return <CheckCircle className="w-4 h-4 text-green-500" />;
    }
  };
  return (
    <div
      className={`bg-card rounded-xl shadow-sm border border-border ${className}`}>

      <div className="p-4 border-b border-border">
        <h3 className="font-semibold text-foreground">Real-time Activity</h3>
      </div>
      <div className="divide-y divide-border max-h-[400px] overflow-y-auto">
        {items.map((item) =>
        <div
          key={item.id}
          className="p-4 hover:bg-muted/50 transition-colors">

            <div className="flex items-start space-x-3">
              <div className="mt-1 p-1.5 bg-muted rounded-full">
                {getIcon(item.type)}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-foreground truncate">
                  {item.message}
                </p>
                <div className="flex items-center mt-1 space-x-2">
                  <span className="text-xs text-muted-foreground">
                    {new Date(item.timestamp).toLocaleTimeString()}
                  </span>
                  {item.stationName &&
                <>
                      <span className="text-muted-foreground">•</span>
                      <span className="text-xs text-muted-foreground">
                        {item.stationName}
                      </span>
                    </>
                }
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>);

}