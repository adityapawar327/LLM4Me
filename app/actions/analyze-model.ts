"use server"

import { google } from "@ai-sdk/google"
import { generateText } from "ai"

export interface ModelRequirements {
  name: string
  minRam: number
  recommendedRam: number
  minVram: number
  recommendedVram: number
  minStorage: number
  framework: string
  modelSize: number
  quantizationOptions: string[]
  cpuRequirements: string
  // githubRepos?: { name: string; description: string | null; url: string }[] // Removed GitHub repos from here
}

export async function analyzeHuggingFaceModel(modelUrl: string): Promise<ModelRequirements | null> {
  try {
    if (!process.env.GOOGLE_GENERATIVE_AI_API_KEY) {
      throw new Error("Google AI API key not configured")
    }

    const modelName = modelUrl.includes("huggingface.co") ? modelUrl.split("/").slice(-2).join("/") : modelUrl.trim()

    let modelData: any = {}
    let modelCard = ""

    try {
      const response = await fetch(`https://huggingface.co/api/models/${modelName}`, {
        headers: process.env.HUGGINGFACE_API_TOKEN
          ? { Authorization: `Bearer ${process.env.HUGGINGFACE_API_TOKEN}` }
          : {},
      })

      if (response.ok) {
        modelData = await response.json()
      }
    } catch (e) {
      console.log("Could not fetch model data from API")
    }

    try {
      const cardResponse = await fetch(`https://huggingface.co/${modelName}/raw/main/README.md`)
      if (cardResponse.ok) {
        modelCard = await cardResponse.text()
      }
    } catch (e) {
      console.log("Could not fetch model card")
    }

    const { text } = await generateText({
      model: google("gemini-2.0-flash-exp"),
      prompt: `Analyze this AI model and extract hardware requirements. Return ONLY a valid JSON object.

      Model Name: ${modelName}
      Model Data: ${JSON.stringify(modelData, null, 2).slice(0, 1000)}
      Model Card: ${modelCard.slice(0, 2000)}

      Return this exact JSON structure:
      {
        "name": "${modelName}",
        "minRam": <number_in_gb>,
        "recommendedRam": <number_in_gb>,
        "minVram": <number_in_gb>,
        "recommendedVram": <number_in_gb>,
        "minStorage": <number_in_gb>,
        "framework": "<pytorch/tensorflow/etc>",
        "modelSize": <number_in_gb>,
        "quantizationOptions": ["fp16", "int8", "int4"],
        "cpuRequirements": "<description>"
      }

      Guidelines for estimates:
      - Small models (<1B params): 4GB RAM, 2GB VRAM
      - Medium models (1-7B params): 8-16GB RAM, 4-8GB VRAM  
      - Large models (7-13B params): 16-32GB RAM, 8-16GB VRAM
      - Very large models (>13B params): 32GB+ RAM, 16GB+ VRAM
      - Storage should be 2-3x model size for safe operation
      - Always include quantization options for optimization`,
    })

    const cleanedText = text.trim().replace(/```json|```/g, "")
    const parsed: ModelRequirements = JSON.parse(cleanedText)

    return parsed
  } catch (error) {
    console.error("Error analyzing model:", error)
    return null
  }
}
