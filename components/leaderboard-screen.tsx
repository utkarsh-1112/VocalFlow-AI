"use client"

import { cn } from "@/lib/utils"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Trophy, Medal, Star, TrendingUp } from "lucide-react"

// Mock data for leaderboard
const weeklyLeaders = [
  { id: 1, name: "Alex Johnson", score: 98, streak: 14, avatar: "/placeholder.svg?height=40&width=40" },
  { id: 2, name: "Jamie Smith", score: 92, streak: 21, avatar: "/placeholder.svg?height=40&width=40" },
  { id: 3, name: "Taylor Brown", score: 87, streak: 10, avatar: "/placeholder.svg?height=40&width=40" },
  { id: 4, name: "Jordan Lee", score: 85, streak: 7, avatar: "/placeholder.svg?height=40&width=40" },
  { id: 5, name: "Casey Wilson", score: 82, streak: 12, avatar: "/placeholder.svg?height=40&width=40" },
  { id: 6, name: "Riley Garcia", score: 79, streak: 9, avatar: "/placeholder.svg?height=40&width=40" },
  { id: 7, name: "Morgan Davis", score: 76, streak: 5, avatar: "/placeholder.svg?height=40&width=40" },
]

const allTimeLeaders = [
  { id: 1, name: "Jamie Smith", score: 9850, streak: 65, avatar: "/placeholder.svg?height=40&width=40" },
  { id: 2, name: "Alex Johnson", score: 9340, streak: 42, avatar: "/placeholder.svg?height=40&width=40" },
  { id: 3, name: "Casey Wilson", score: 8720, streak: 38, avatar: "/placeholder.svg?height=40&width=40" },
  { id: 4, name: "Taylor Brown", score: 8150, streak: 29, avatar: "/placeholder.svg?height=40&width=40" },
  { id: 5, name: "Jordan Lee", score: 7890, streak: 31, avatar: "/placeholder.svg?height=40&width=40" },
  { id: 6, name: "Riley Garcia", score: 7560, streak: 27, avatar: "/placeholder.svg?height=40&width=40" },
  { id: 7, name: "Morgan Davis", score: 7230, streak: 24, avatar: "/placeholder.svg?height=40&width=40" },
]

export default function LeaderboardScreen() {
  const [leaderboardType, setLeaderboardType] = useState("weekly")
  const currentUser = { id: 4, name: "Jordan Lee" }

  const getLeaderboardData = () => {
    return leaderboardType === "weekly" ? weeklyLeaders : allTimeLeaders
  }

  const getMedalIcon = (position: number) => {
    switch (position) {
      case 0:
        return <Trophy className="h-5 w-5 text-yellow-500" />
      case 1:
        return <Medal className="h-5 w-5 text-gray-400" />
      case 2:
        return <Medal className="h-5 w-5 text-amber-700" />
      default:
        return <span className="text-sm font-medium ml-1">{position + 1}</span>
    }
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Leaderboard</CardTitle>
          <CardDescription>See how you rank against other users</CardDescription>
          <Tabs value={leaderboardType} onValueChange={setLeaderboardType} className="mt-2">
            <TabsList>
              <TabsTrigger value="weekly">This Week</TabsTrigger>
              <TabsTrigger value="allTime">All Time</TabsTrigger>
            </TabsList>
          </Tabs>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {getLeaderboardData().map((user, index) => (
              <div
                key={user.id}
                className={cn(
                  "flex items-center justify-between p-3 rounded-lg",
                  user.id === currentUser.id ? "bg-primary/10 border border-primary/20" : "hover:bg-accent",
                )}
              >
                <div className="flex items-center gap-3">
                  <div className="flex items-center justify-center w-8">{getMedalIcon(index)}</div>
                  <Avatar>
                    <AvatarImage src={user.avatar} alt={user.name} />
                    <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
                  </Avatar>
                  <div>
                    <div className="font-medium">
                      {user.name}
                      {user.id === currentUser.id && (
                        <Badge variant="outline" className="ml-2">
                          You
                        </Badge>
                      )}
                    </div>
                    <div className="text-sm text-muted-foreground flex items-center gap-1">
                      <Star className="h-3 w-3" /> {user.streak} day streak
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="font-bold">{user.score}</div>
                  <div className="text-sm text-muted-foreground">points</div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Achievements</CardTitle>
          <CardDescription>Unlock badges by improving your skills</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="flex flex-col items-center p-3 border rounded-lg">
              <div className="w-12 h-12 rounded-full bg-green-100 dark:bg-green-900 flex items-center justify-center mb-2">
                <TrendingUp className="h-6 w-6 text-green-600 dark:text-green-400" />
              </div>
              <div className="text-center">
                <div className="font-medium">Consistent</div>
                <div className="text-xs text-muted-foreground">7-day streak</div>
              </div>
            </div>

            <div className="flex flex-col items-center p-3 border rounded-lg">
              <div className="w-12 h-12 rounded-full bg-blue-100 dark:bg-blue-900 flex items-center justify-center mb-2">
                <Star className="h-6 w-6 text-blue-600 dark:text-blue-400" />
              </div>
              <div className="text-center">
                <div className="font-medium">Wordsmith</div>
                <div className="text-xs text-muted-foreground">Used 50 new words</div>
              </div>
            </div>

            <div className="flex flex-col items-center p-3 border rounded-lg">
              <div className="w-12 h-12 rounded-full bg-purple-100 dark:bg-purple-900 flex items-center justify-center mb-2">
                <Trophy className="h-6 w-6 text-purple-600 dark:text-purple-400" />
              </div>
              <div className="text-center">
                <div className="font-medium">Top 10</div>
                <div className="text-xs text-muted-foreground">Weekly leaderboard</div>
              </div>
            </div>

            <div className="flex flex-col items-center p-3 border rounded-lg opacity-50">
              <div className="w-12 h-12 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center mb-2">
                <Medal className="h-6 w-6 text-gray-400" />
              </div>
              <div className="text-center">
                <div className="font-medium">Filler Free</div>
                <div className="text-xs text-muted-foreground">No fillers for 3 days</div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

