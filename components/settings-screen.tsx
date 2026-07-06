"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Slider } from "@/components/ui/slider"
import { Bell, Clock, Volume2, Shield, Languages, Save } from "lucide-react"
import { useTheme } from "next-themes"

export default function SettingsScreen() {
  const { theme, setTheme } = useTheme()
  const [notificationTime, setNotificationTime] = useState("09:00")
  const [notificationsEnabled, setNotificationsEnabled] = useState(true)
  const [fillerDetection, setFillerDetection] = useState(true)
  const [voiceVolume, setVoiceVolume] = useState(80)
  const [language, setLanguage] = useState("english")

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Bell className="h-5 w-5" />
            Notifications
          </CardTitle>
          <CardDescription>Configure when and how you receive notifications</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <Label htmlFor="notifications" className="flex flex-col space-y-1">
              <span>Enable notifications</span>
              <span className="font-normal text-sm text-muted-foreground">
                Receive daily word suggestions and reminders
              </span>
            </Label>
            <Switch id="notifications" checked={notificationsEnabled} onCheckedChange={setNotificationsEnabled} />
          </div>

          <div className="space-y-2">
            <Label htmlFor="notification-time" className="flex items-center gap-2">
              <Clock className="h-4 w-4" />
              Daily word notification time
            </Label>
            <Input
              id="notification-time"
              type="time"
              value={notificationTime}
              onChange={(e) => setNotificationTime(e.target.value)}
              disabled={!notificationsEnabled}
            />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Volume2 className="h-5 w-5" />
            Audio Settings
          </CardTitle>
          <CardDescription>Configure voice and sound settings</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <Label htmlFor="filler-detection" className="flex flex-col space-y-1">
              <span>Real-time filler word detection</span>
              <span className="font-normal text-sm text-muted-foreground">Detect filler words as you speak</span>
            </Label>
            <Switch id="filler-detection" checked={fillerDetection} onCheckedChange={setFillerDetection} />
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <Label>Voice feedback volume</Label>
              <span className="text-sm">{voiceVolume}%</span>
            </div>
            <Slider
              value={[voiceVolume]}
              min={0}
              max={100}
              step={1}
              onValueChange={(value) => setVoiceVolume(value[0])}
            />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Languages className="h-5 w-5" />
            Language & Appearance
          </CardTitle>
          <CardDescription>Configure language and theme settings</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="language">Language</Label>
            <Select value={language} onValueChange={setLanguage}>
              <SelectTrigger id="language">
                <SelectValue placeholder="Select language" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="english">English</SelectItem>
                <SelectItem value="spanish">Spanish</SelectItem>
                <SelectItem value="french">French</SelectItem>
                <SelectItem value="german">German</SelectItem>
                <SelectItem value="chinese">Chinese</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="theme">Theme</Label>
            <Select value={theme || "system"} onValueChange={setTheme}>
              <SelectTrigger id="theme">
                <SelectValue placeholder="Select theme" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="light">Light</SelectItem>
                <SelectItem value="dark">Dark</SelectItem>
                <SelectItem value="system">System</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Shield className="h-5 w-5" />
            Privacy
          </CardTitle>
          <CardDescription>Manage your data and privacy settings</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <Label htmlFor="data-collection" className="flex flex-col space-y-1">
              <span>Allow data collection for improvement</span>
              <span className="font-normal text-sm text-muted-foreground">
                Help us improve by sharing anonymous usage data
              </span>
            </Label>
            <Switch id="data-collection" defaultChecked />
          </div>

          <div className="flex items-center justify-between">
            <Label htmlFor="personalized-suggestions" className="flex flex-col space-y-1">
              <span>Personalized word suggestions</span>
              <span className="font-normal text-sm text-muted-foreground">
                Receive suggestions based on your usage patterns
              </span>
            </Label>
            <Switch id="personalized-suggestions" defaultChecked />
          </div>
        </CardContent>
        <CardFooter>
          <Button variant="outline" className="w-full">
            Export My Data
          </Button>
        </CardFooter>
      </Card>

      <Button className="w-full">
        <Save className="h-4 w-4 mr-2" />
        Save Settings
      </Button>
    </div>
  )
}

