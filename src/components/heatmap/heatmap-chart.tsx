"use client"

import { Bar, BarChart, CartesianGrid, XAxis, YAxis, ResponsiveContainer, Tooltip } from "recharts"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { ChartTooltipContent } from "@/components/ui/chart"

const chartData = [
  { industry: "Tech", jobs: 186, fill: "hsl(var(--primary))" },
  { industry: "Healthcare", jobs: 150, fill: "hsl(var(--accent))" },
  { industry: "Finance", jobs: 120, fill: "hsl(var(--primary))" },
  { industry: "Marketing", jobs: 90, fill: "hsl(var(--accent))" },
  { industry: "Education", jobs: 60, fill: "hsl(var(--primary))" },
  { industry: "Retail", jobs: 45, fill: "hsl(var(--accent))" },
  { industry: "Manufacturing", jobs: 75, fill: "hsl(var(--primary))" },
]

export function HeatmapChart() {
  return (
    <Card className="bg-card/60 backdrop-blur-sm border border-primary/10">
      <CardHeader>
        <CardTitle>Job Demand by Industry</CardTitle>
        <CardDescription>Number of open positions currently on the platform.</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="h-[400px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData} layout="vertical" margin={{ left: 10, right: 30 }}>
              <CartesianGrid strokeDasharray="3 3" horizontal={false} />
              <XAxis type="number" stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false} />
              <YAxis
                type="category"
                dataKey="industry"
                stroke="hsl(var(--muted-foreground))"
                fontSize={12}
                tickLine={false}
                axisLine={false}
                tick={{ fill: 'hsl(var(--foreground))' }}
                width={100}
              />
              <Tooltip
                cursor={{ fill: 'hsl(var(--secondary))' }}
                content={<ChartTooltipContent indicator="dot" />}
              />
              <Bar dataKey="jobs" radius={[0, 4, 4, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  )
}
