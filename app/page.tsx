"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ModeToggle } from "@/components/mode-toggle"
import HomeScreen from "@/components/home-screen"
import ChatScreen from "@/components/chat-screen"
import StatsScreen from "@/components/stats-screen"
import LeaderboardScreen from "@/components/leaderboard-screen"
import SettingsScreen from "@/components/settings-screen"
import LoginScreen from "@/components/login-screen"

const FLOATING_WORDS = [
  "Articulate",
  "Eloquent",
  "Concise",
  "Persuasive",
  "Clarity",
  "Confidence",
  "Engaging",
  "Expressive",
  "Fluent",
  "Coherent",
  "Precise",
  "Compelling",
  "Authentic",
  "Dynamic",
  "Effective",
  "Empathetic",
  "Assertive",
  "Thoughtful",
  "Succinct",
  "Resonant",
] as const

const WORD_LAYOUTS = FLOATING_WORDS.map((_, index) => ({
  left: ((index * 37) % 90) + 5,
  top: ((index * 53) % 85) + 5,
  fontSize: 0.8 + (index % 5) * 0.3,
  rotate: (index % 7) * 6 - 18,
  duration: 10 + (index % 8) * 2.5,
  delay: (index % 6) * 0.8,
}))

export default function VocalFlowAI() {
  const [activeTab, setActiveTab] = useState("home")
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    const savedAuthState = localStorage.getItem("vocalflow-auth")
    if (savedAuthState === "true") {
      setIsAuthenticated(true)
    }
  }, [])

  const handleLogin = () => {
    setIsAuthenticated(true)
    localStorage.setItem("vocalflow-auth", "true")
  }

  const handleLogout = () => {
    setIsAuthenticated(false)
    localStorage.removeItem("vocalflow-auth")
    setActiveTab("home")
  }

  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-10 dark:opacity-5">
        {mounted ? <FloatingWords /> : null}
      </div>

      {!isAuthenticated ? (
        <LoginScreen onLogin={handleLogin} />
      ) : (
        <div className="container mx-auto px-4 py-6 relative z-10">
          <header className="flex justify-between items-center mb-6">
            <div className="flex items-center gap-2">
              <h1 className="text-2xl font-bold text-primary">VocalFlow AI</h1>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm" onClick={handleLogout}>
                Logout
              </Button>
              <ModeToggle />
            </div>
          </header>

          <Tabs defaultValue="home" value={activeTab} onValueChange={setActiveTab} className="w-full">
            <TabsList className="grid grid-cols-5 w-full">
              <TabsTrigger value="home">Home</TabsTrigger>
              <TabsTrigger value="chat">Chat</TabsTrigger>
              <TabsTrigger value="stats">Stats</TabsTrigger>
              <TabsTrigger value="leaderboard">Leaderboard</TabsTrigger>
              <TabsTrigger value="settings">Settings</TabsTrigger>
            </TabsList>
            <TabsContent value="home">
              <HomeScreen />
            </TabsContent>
            <TabsContent value="chat">
              <ChatScreen />
            </TabsContent>
            <TabsContent value="stats">
              <StatsScreen />
            </TabsContent>
            <TabsContent value="leaderboard">
              <LeaderboardScreen />
            </TabsContent>
            <TabsContent value="settings">
              <SettingsScreen />
            </TabsContent>
          </Tabs>
        </div>
      )}
    </div>
  )
}

function FloatingWords() {
  return (
    <div className="absolute inset-0">
      {FLOATING_WORDS.map((word, index) => {
        const layout = WORD_LAYOUTS[index]
        return (
          <div
            key={word}
            className="absolute text-primary font-bold opacity-50"
            style={{
              left: `${layout.left}%`,
              top: `${layout.top}%`,
              fontSize: `${layout.fontSize}rem`,
              transform: `rotate(${layout.rotate}deg)`,
              animation: `float ${layout.duration}s linear infinite`,
              animationDelay: `${layout.delay}s`,
            }}
          >
            {word}
          </div>
        )
      })}
    </div>
  )
}
