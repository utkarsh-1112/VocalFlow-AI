"use client"

import type React from "react"

import { useState, useRef, useEffect } from "react"
import { useChat } from "@ai-sdk/react"
import { DefaultChatTransport } from "ai"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Mic, Send, AlertCircle } from "lucide-react"
import { cn } from "@/lib/utils"

function getMessageText(message: { parts: Array<{ type: string; text?: string }> }) {
  return message.parts
    .filter((part) => part.type === "text")
    .map((part) => part.text ?? "")
    .join("")
}

export default function ChatScreen() {
  const [input, setInput] = useState("")
  const { messages, sendMessage, status, error } = useChat({
    transport: new DefaultChatTransport({ api: "/api/chat" }),
    messages: [
      {
        id: "1",
        role: "assistant",
        parts: [
          {
            type: "text",
            text: "Hello! I'm your VocalFlow AI assistant. I'll help you improve your communication skills. Try saying something, and I'll provide feedback on your language use and suggest improvements.",
          },
        ],
      },
    ],
  })

  const [isRecording, setIsRecording] = useState(false)
  const [fillerWords, setFillerWords] = useState<string[]>([])
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const isLoading = status === "submitted" || status === "streaming"

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }, [messages])

  const toggleRecording = () => {
    setIsRecording(!isRecording)
    if (!isRecording) {
      setTimeout(() => {
        setFillerWords(["um", "like"])
      }, 2000)
    } else {
      setFillerWords([])
    }
  }

  const handleFormSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (!input.trim()) return

    const fillerWordList = ["um", "like", "actually", "basically", "literally", "you know"]
    const detectedWords = fillerWordList.filter(
      (word) =>
        input.toLowerCase().includes(` ${word} `) ||
        input.toLowerCase().startsWith(`${word} `) ||
        input.toLowerCase().endsWith(` ${word}`),
    )
    setFillerWords(detectedWords)

    sendMessage({ text: input })
    setInput("")
  }

  return (
    <Card className="h-[calc(100vh-12rem)]">
      <CardHeader>
        <CardTitle>AI Communication Coach</CardTitle>
      </CardHeader>
      <CardContent className="flex-1 overflow-y-auto">
        <div className="space-y-4">
          {error && (
            <div className="rounded-lg border border-destructive/40 bg-destructive/10 px-4 py-3 text-sm text-destructive">
              {error.message}
            </div>
          )}

          {messages.map((message) => (
            <div key={message.id} className={cn("flex", message.role === "user" ? "justify-end" : "justify-start")}>
              <div
                className={cn(
                  "rounded-lg px-4 py-2 max-w-[80%]",
                  message.role === "user" ? "bg-primary text-primary-foreground" : "bg-muted",
                )}
              >
                {getMessageText(message)}
              </div>
            </div>
          ))}

          {fillerWords.length > 0 && (
            <div className="flex justify-center my-2">
              <div className="bg-yellow-100 dark:bg-yellow-900 text-yellow-800 dark:text-yellow-200 rounded-lg px-4 py-2 flex items-center gap-2">
                <AlertCircle className="h-4 w-4" />
                <span>Filler words detected: </span>
                <div className="flex gap-1 flex-wrap">
                  {fillerWords.map((word, index) => (
                    <Badge key={index} variant="outline" className="bg-yellow-200 dark:bg-yellow-800">
                      {word}
                    </Badge>
                  ))}
                </div>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>
      </CardContent>
      <CardFooter>
        <form onSubmit={handleFormSubmit} className="flex w-full gap-2">
          <Button type="button" variant={isRecording ? "destructive" : "outline"} size="icon" onClick={toggleRecording}>
            <Mic className="h-4 w-4" />
          </Button>
          <Input
            placeholder="Type your message..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            className="flex-1"
          />
          <Button type="submit" disabled={isLoading}>
            <Send className="h-4 w-4" />
          </Button>
        </form>
      </CardFooter>
    </Card>
  )
}
