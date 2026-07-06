import { openai } from "@ai-sdk/openai"
import {
  streamText,
  convertToModelMessages,
  createUIMessageStream,
  createUIMessageStreamResponse,
  toUIMessageStream,
  type UIMessage,
} from "ai"

export const maxDuration = 30

const SYSTEM_PROMPT =
  "You are VocalFlow AI, a communication coach assistant designed to help users improve their speaking skills. Your job is to provide constructive feedback on their language use, detect filler words, suggest vocabulary improvements, and offer tips to enhance clarity and effectiveness. Be encouraging but honest in your feedback."

function getLastUserMessage(messages: UIMessage[]): string {
  for (let i = messages.length - 1; i >= 0; i--) {
    const message = messages[i]
    if (message.role !== "user") continue

    return message.parts
      .filter((part) => part.type === "text")
      .map((part) => part.text ?? "")
      .join("")
  }

  return ""
}

function buildDemoResponse(userText: string): string {
  if (!userText.trim()) {
    return "Demo mode is active. Add OPENAI_API_KEY to .env.local for live AI coaching. Try typing a sentence and I will share sample communication feedback."
  }

  const fillerWords = ["um", "like", "actually", "basically", "literally", "you know"].filter((word) =>
    userText.toLowerCase().includes(word),
  )

  const feedback = [
    "Demo mode response:",
    `You said: "${userText}"`,
    fillerWords.length > 0
      ? `Filler words detected: ${fillerWords.join(", ")}. Try pausing briefly instead of using fillers.`
      : "Good job keeping filler words to a minimum.",
    "Tip: Use shorter sentences and stronger verbs to sound more confident.",
    "Add OPENAI_API_KEY to .env.local and restart the dev server for full AI coaching.",
  ]

  return feedback.join("\n\n")
}

function createDemoStream(messages: UIMessage[]) {
  const responseText = buildDemoResponse(getLastUserMessage(messages))
  const messageId = "demo-response"

  return createUIMessageStream({
    originalMessages: messages,
    execute: ({ writer }) => {
      writer.write({ type: "text-start", id: messageId })

      for (const word of responseText.split(" ")) {
        writer.write({
          type: "text-delta",
          id: messageId,
          delta: `${word} `,
        })
      }

      writer.write({ type: "text-end", id: messageId })
    },
  })
}

export async function POST(req: Request) {
  const { messages }: { messages: UIMessage[] } = await req.json()

  if (!process.env.OPENAI_API_KEY) {
    return createUIMessageStreamResponse({
      stream: createDemoStream(messages),
    })
  }

  try {
    const result = streamText({
      model: openai("gpt-4o"),
      system: SYSTEM_PROMPT,
      messages: await convertToModelMessages(messages),
    })

    return createUIMessageStreamResponse({
      stream: toUIMessageStream({ stream: result.stream }),
    })
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : "Failed to generate a response."

    return createUIMessageStreamResponse({
      stream: createUIMessageStream({
        originalMessages: messages,
        onError: () => errorMessage,
        execute: ({ writer }) => {
          const messageId = "error-response"
          writer.write({ type: "text-start", id: messageId })
          writer.write({
            type: "text-delta",
            id: messageId,
            delta: `Unable to reach OpenAI right now: ${errorMessage}`,
          })
          writer.write({ type: "text-end", id: messageId })
        },
      }),
    })
  }
}
