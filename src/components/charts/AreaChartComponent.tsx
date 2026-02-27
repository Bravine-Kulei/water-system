import React, { Component } from 'react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer } from
'recharts';
interface AreaChartProps {
  data?: any[];
}
const defaultData = [
{
  name: '00:00',
  value: 40
},
{
  name: '04:00',
  value: 30
},
{
  name: '08:00',
  value: 200
},
{
  name: '12:00',
  value: 278
},
{
  name: '16:00',
  value: 189
},
{
  name: '20:00',
  value: 239
},
{
  name: '23:59',
  value: 100
}];

export function AreaChartComponent({ data = defaultData }: AreaChartProps) {
  return (
    <div className="h-[300px] w-full">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart
          data={data}
          margin={{
            top: 10,
            right: 30,
            left: 0,
            bottom: 0
          }}>

          <defs>
            <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
              <stop
                offset="5%"
                stopColor="hsl(var(--primary))"
                stopOpacity={0.3} />

              <stop
                offset="95%"
                stopColor="hsl(var(--primary))"
                stopOpacity={0} />

            </linearGradient>
          </defs>
          <CartesianGrid
            strokeDasharray="3 3"
            vertical={false}
            stroke="hsl(var(--border))" />

          <XAxis
            dataKey="name"
            axisLine={false}
            tickLine={false}
            tick={{
              fill: 'hsl(var(--muted-foreground))',
              fontSize: 12
            }}
            dy={10} />

          <YAxis
            axisLine={false}
            tickLine={false}
            tick={{
              fill: 'hsl(var(--muted-foreground))',
              fontSize: 12
            }} />

          <Tooltip
            contentStyle={{
              borderRadius: '8px',
              border: '1px solid hsl(var(--border))',
              backgroundColor: 'hsl(var(--card))',
              color: 'hsl(var(--foreground))',
              boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'
            }} />

          <Area
            type="monotone"
            dataKey="value"
            stroke="hsl(var(--primary))"
            strokeWidth={2}
            fillOpacity={1}
            fill="url(#colorValue)" />

        </AreaChart>
      </ResponsiveContainer>
    </div>);

}