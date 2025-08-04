"use server"

import { google } from "@ai-sdk/google"
import { generateText } from "ai"

export interface HardwareSpecs {
  ram: {
    amount: number
    type: string
  }
  gpu: {
    model: string
    vram: number
    computeCapability?: string
  }
  cpu: {
    model: string
    cores: number
    architecture: string
  }
  storage: {
    available: number
    type: string
  }
  os?: string
}

export async function parseHardwareSpecs(userInput: string): Promise<HardwareSpecs | null> {
  try {
    if (!process.env.GOOGLE_GENERATIVE_AI_API_KEY) {
      throw new Error("Google AI API key not configured")
    }

    const { text } = await generateText({
      model: google("gemini-2.0-flash-exp"),
      prompt: `You are a hardware specification parser. Extract hardware specifications from the following text and return ONLY a valid JSON object with this exact structure. If any information is missing, make reasonable estimates based on context.

      Required JSON structure:
      {
        "ram": {"amount": <number_in_gb>, "type": "<DDR4/DDR5/etc>"},
        "gpu": {"model": "<exact_model_name>", "vram": <number_in_gb>, "computeCapability": "<if_mentioned>"},
        "cpu": {"model": "<exact_model_name>", "cores": <number>, "architecture": "<x86_64/ARM/etc>"},
        "storage": {"available": <number_in_gb>, "type": "<SSD/HDD/NVMe>"},
        "os": "<operating_system_if_mentioned>"
      }

      Text to analyze: "${userInput}"
      
      Rules:
      - Return ONLY the JSON object, no additional text
      - Use reasonable defaults if information is missing
      - Convert all memory/storage to GB
      - Be specific with model names
      - If GPU VRAM is not mentioned, estimate based on GPU model`,
    })

    const cleanedText = text.trim().replace(/```json|```/g, "")
    const parsed = JSON.parse(cleanedText)

    // Validate the structure
    if (!parsed.ram || !parsed.gpu || !parsed.cpu || !parsed.storage) {
      throw new Error("Invalid hardware specification structure")
    }

    return parsed
  } catch (error) {
    console.error("Error parsing hardware specs:", error)
    return null
  }
}
