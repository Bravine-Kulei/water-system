import React, { Component } from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer } from
'recharts';
interface BarChartProps {
  data?: any[];
}
const defaultData = [
{
  name: 'Kibera A',
  value: 4000
},
{
  name: 'Mathare',
  value: 3000
},
{
  name: 'Mukuru',
  value: 2000
},
{
  name: 'Kawangware',
  value: 2780
},
{
  name: 'Kibera B',
  value: 1890
}];

export function BarChartComponent({ data = defaultData }: BarChartProps) {
  return (
    <div className="h-[300px] w-full">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart
          data={data}
          margin={{
            top: 10,
            right: 30,
            left: 0,
            bottom: 0
          }}>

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
            cursor={{
              fill: 'hsl(var(--muted))'
            }}
            contentStyle={{
              borderRadius: '8px',
              border: '1px solid hsl(var(--border))',
              backgroundColor: 'hsl(var(--card))',
              color: 'hsl(var(--foreground))',
              boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'
            }} />

          <Bar
            dataKey="value"
            fill="hsl(var(--primary))"
            radius={[4, 4, 0, 0]}
            barSize={40} />

        </BarChart>
      </ResponsiveContainer>
    </div>);

}