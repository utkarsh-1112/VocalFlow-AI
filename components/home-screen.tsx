"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Bell, Award, TrendingUp, MessageSquare, BookOpen } from "lucide-react"

export default function HomeScreen() {
  const [streak, setStreak] = useState(7)
  const [progress, setProgress] = useState(68)
  const [dailyWords, setDailyWords] = useState([
    { word: "Eloquent", definition: "Fluent or persuasive in speaking or writing" },
    { word: "Articulate", definition: "Having or showing the ability to speak fluently and coherently" },
    { word: "Concise", definition: "Giving a lot of information clearly and in a few words" },
  ])

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-lg flex items-center gap-2">
              <Award className="h-5 w-5 text-yellow-500" />
              Current Streak
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{streak} days</div>
            <p className="text-sm text-muted-foreground mt-1">Keep it going!</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-lg flex items-center gap-2">
              <TrendingUp className="h-5 w-5 text-green-500" />
              Weekly Progress
            </CardTitle>
          </CardHeader>
          <CardContent>
            <Progress value={progress} className="h-2 mt-2" />
            <p className="text-sm text-muted-foreground mt-2">{progress}% of weekly goal</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-lg flex items-center gap-2">
              <MessageSquare className="h-5 w-5 text-blue-500" />
              Filler Words
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex gap-2 flex-wrap">
              <Badge variant="secondary">um</Badge>
              <Badge variant="secondary">like</Badge>
              <Badge variant="secondary">you know</Badge>
              <Badge variant="secondary">actually</Badge>
            </div>
            <p className="text-sm text-muted-foreground mt-2">Reduced by 23% this week</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <BookOpen className="h-5 w-5 text-primary" />
            Today's Word Suggestions
          </CardTitle>
          <CardDescription>Expand your vocabulary with these daily words</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {dailyWords.map((item, index) => (
              <div key={index} className="border-b pb-3 last:border-0">
                <div className="font-medium text-lg">{item.word}</div>
                <div className="text-sm text-muted-foreground">{item.definition}</div>
              </div>
            ))}
          </div>
        </CardContent>
        <CardFooter>
          <Button variant="outline" className="w-full">
            <Bell className="h-4 w-4 mr-2" />
            Set Notification Time
          </Button>
        </CardFooter>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Recent AI Feedback</CardTitle>
          <CardDescription>Your latest performance review</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            <p>
              Your communication has improved significantly over the past week. You've reduced filler words by 23% and
              incorporated 7 new vocabulary words into your conversations.
            </p>
            <p>Areas to focus on: Pacing of speech and more concise explanations.</p>
          </div>
        </CardContent>
        <CardFooter>
          <Button>View Full Review</Button>
        </CardFooter>
      </Card>
    </div>
  )
}

