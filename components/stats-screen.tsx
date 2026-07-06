"use client"

import { Badge } from "@/components/ui/badge"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Calendar } from "@/components/ui/calendar"
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from "recharts"

// Mock data for charts
const weeklyData = [
  { name: "Mon", fillerWords: 24, newWords: 3 },
  { name: "Tue", fillerWords: 18, newWords: 5 },
  { name: "Wed", fillerWords: 15, newWords: 2 },
  { name: "Thu", fillerWords: 12, newWords: 4 },
  { name: "Fri", fillerWords: 10, newWords: 6 },
  { name: "Sat", fillerWords: 8, newWords: 3 },
  { name: "Sun", fillerWords: 5, newWords: 7 },
]

const monthlyData = [
  { name: "Week 1", score: 65 },
  { name: "Week 2", score: 72 },
  { name: "Week 3", score: 78 },
  { name: "Week 4", score: 85 },
]

export default function StatsScreen() {
  const [date, setDate] = useState<Date | undefined>(new Date())
  const [timeframe, setTimeframe] = useState("weekly")

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Communication Progress</CardTitle>
          <CardDescription>Track your improvement over time</CardDescription>
          <Tabs value={timeframe} onValueChange={setTimeframe} className="mt-2">
            <TabsList>
              <TabsTrigger value="weekly">Weekly</TabsTrigger>
              <TabsTrigger value="monthly">Monthly</TabsTrigger>
            </TabsList>
          </Tabs>
        </CardHeader>
        <CardContent>
          <div className="h-[300px]">
            {timeframe === "weekly" ? (
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={weeklyData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="fillerWords" name="Filler Words" fill="#ef4444" />
                  <Bar dataKey="newWords" name="New Words Used" fill="#3b82f6" />
                </BarChart>
              </ResponsiveContainer>
            ) : (
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={monthlyData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip />
                  <Line type="monotone" dataKey="score" name="Communication Score" stroke="#10b981" strokeWidth={2} />
                </LineChart>
              </ResponsiveContainer>
            )}
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Activity Calendar</CardTitle>
            <CardDescription>Your daily practice streak</CardDescription>
          </CardHeader>
          <CardContent>
            <Calendar
              mode="single"
              selected={date}
              onSelect={setDate}
              className="rounded-md border"
              // Simulate active days
              modifiers={{
                booked: [
                  new Date(2025, 2, 20),
                  new Date(2025, 2, 21),
                  new Date(2025, 2, 22),
                  new Date(2025, 2, 23),
                  new Date(2025, 2, 24),
                  new Date(2025, 2, 25),
                  new Date(2025, 2, 26),
                ],
              }}
              modifiersStyles={{
                booked: {
                  backgroundColor: "hsl(var(--primary))",
                  color: "hsl(var(--primary-foreground))",
                  borderRadius: "50%",
                },
              }}
            />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Vocabulary Growth</CardTitle>
            <CardDescription>New words learned and used</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div>
                <div className="flex justify-between mb-1">
                  <span className="text-sm font-medium">Weekly Goal</span>
                  <span className="text-sm font-medium">25/30 words</span>
                </div>
                <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2.5">
                  <div className="bg-blue-600 h-2.5 rounded-full" style={{ width: "83%" }}></div>
                </div>
              </div>

              <div className="border rounded-lg p-4">
                <h4 className="font-medium mb-2">Recently Used Words</h4>
                <div className="flex flex-wrap gap-2">
                  <Badge>Eloquent</Badge>
                  <Badge>Articulate</Badge>
                  <Badge>Concise</Badge>
                  <Badge>Persuasive</Badge>
                  <Badge>Compelling</Badge>
                  <Badge>Resonant</Badge>
                  <Badge>Expressive</Badge>
                </div>
              </div>

              <div className="border rounded-lg p-4">
                <h4 className="font-medium mb-2">Most Frequent Filler Words</h4>
                <div className="flex flex-wrap gap-2">
                  <Badge variant="outline">um (32%)</Badge>
                  <Badge variant="outline">like (28%)</Badge>
                  <Badge variant="outline">you know (15%)</Badge>
                  <Badge variant="outline">actually (10%)</Badge>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

