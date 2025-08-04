"use server"

import { google } from "@ai-sdk/google"
import { generateText } from "ai"

export interface LLMUpdate {
  id: string
  title: string
  description: string
  type: "release" | "update" | "fix" | "feature" | "news"
  modelName?: string
  version?: string
  date: string
  importance: "low" | "medium" | "high" | "critical"
  tags: string[]
  url?: string
}

export interface ModelTimeline {
  modelName: string
  updates: LLMUpdate[]
  lastUpdated: string
}

export async function getLatestLLMUpdates(): Promise<LLMUpdate[]> {
  try {
    if (!process.env.GOOGLE_GENERATIVE_AI_API_KEY) {
      throw new Error("Google AI API key not configured")
    }

    const { text } = await generateText({
      model: google("gemini-2.0-flash-exp"),
      prompt: `Generate realistic and current LLM updates, releases, and news for the local AI community. Return ONLY a valid JSON array with 8-12 recent updates.

      Required JSON structure:
      [
        {
          "id": "unique_id",
          "title": "Update title",
          "description": "Detailed description of the update",
          "type": "release|update|fix|feature|news",
          "modelName": "model_name_if_applicable",
          "version": "version_if_applicable",
          "date": "YYYY-MM-DD",
          "importance": "low|medium|high|critical",
          "tags": ["tag1", "tag2", "tag3"],
          "url": "https://example.com/update"
        }
      ]

      Focus on:
      - Recent developments in popular models like Llama, Mistral, Phi, Gemma, CodeLlama
      - Performance improvements, bug fixes, new quantization options
      - Hardware compatibility improvements
      - New model releases and updates
      - Community tools and integrations
      - Optimization techniques and benchmarks
      - Make dates recent (within last 30 days)
      - Include realistic version numbers and URLs`,
    })

    const cleanedText = text.trim().replace(/```json|```/g, "")
    const updates = JSON.parse(cleanedText)

    return Array.isArray(updates) ? updates : []
  } catch (error) {
    console.error("Error fetching LLM updates:", error)
    return []
  }
}

export async function getModelTimeline(modelName: string): Promise<ModelTimeline | null> {
  try {
    if (!process.env.GOOGLE_GENERATIVE_AI_API_KEY) {
      throw new Error("Google AI API key not configured")
    }

    const { text } = await generateText({
      model: google("gemini-2.0-flash-exp"),
      prompt: `Generate a detailed timeline of updates, releases, and changes for the AI model: "${modelName}". Return ONLY a valid JSON object.

      Required JSON structure:
      {
        "modelName": "${modelName}",
        "updates": [
          {
            "id": "unique_id",
            "title": "Update title",
            "description": "Detailed description",
            "type": "release|update|fix|feature|news",
            "modelName": "${modelName}",
            "version": "version_number",
            "date": "YYYY-MM-DD",
            "importance": "low|medium|high|critical",
            "tags": ["tag1", "tag2"],
            "url": "https://huggingface.co/model/updates"
          }
        ],
        "lastUpdated": "YYYY-MM-DD"
      }

      Generate 6-10 realistic updates for this model including:
      - Version releases with new features
      - Bug fixes and performance improvements
      - Quantization updates
      - Hardware compatibility improvements
      - Community contributions
      - Benchmark results
      - Make dates span the last 6 months
      - Include realistic version numbers`,
    })

    const cleanedText = text.trim().replace(/```json|```/g, "")
    const timeline = JSON.parse(cleanedText)

    return timeline
  } catch (error) {
    console.error("Error fetching model timeline:", error)
    return null
  }
}

export async function searchModelUpdates(query: string): Promise<LLMUpdate[]> {
  try {
    if (!process.env.GOOGLE_GENERATIVE_AI_API_KEY) {
      throw new Error("Google AI API key not configured")
    }

    const { text } = await generateText({
      model: google("gemini-2.0-flash-exp"),
      prompt: `Search for LLM updates related to: "${query}". Return ONLY a valid JSON array with relevant updates.

      Required JSON structure:
      [
        {
          "id": "unique_id",
          "title": "Update title",
          "description": "Detailed description",
          "type": "release|update|fix|feature|news",
          "modelName": "model_name_if_applicable",
          "version": "version_if_applicable",
          "date": "YYYY-MM-DD",
          "importance": "low|medium|high|critical",
          "tags": ["tag1", "tag2"],
          "url": "https://example.com/update"
        }
      ]

      Generate 5-8 updates related to the search query, focusing on:
      - Relevant model updates and releases
      - Performance improvements
      - Bug fixes and optimizations
      - New features and capabilities
      - Hardware compatibility
      - Make dates recent (within last 60 days)`,
    })

    const cleanedText = text.trim().replace(/```json|```/g, "")
    const updates = JSON.parse(cleanedText)

    return Array.isArray(updates) ? updates : []
  } catch (error) {
    console.error("Error searching model updates:", error)
    return []
  }
}
