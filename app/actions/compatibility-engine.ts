"use server"

import { google } from "@ai-sdk/google"
import { generateText } from "ai"
import type { HardwareSpecs } from "./analyze-hardware"
import type { ModelRequirements } from "./analyze-model"

export interface CompatibilityReport {
  overallScore: number
  ramCompatibility: {
    score: number
    status: "excellent" | "good" | "marginal" | "insufficient"
    details: string
  }
  gpuCompatibility: {
    score: number
    status: "excellent" | "good" | "marginal" | "insufficient"
    details: string
  }
  cpuCompatibility: {
    score: number
    status: "excellent" | "good" | "marginal" | "insufficient"
    details: string
  }
  storageCompatibility: {
    score: number
    status: "excellent" | "good" | "marginal" | "insufficient"
    details: string
  }
  recommendations: string[]
  alternativeModels: string[]
  optimizations: string[]
}

export async function generateCompatibilityReport(
  hardware: HardwareSpecs,
  model: ModelRequirements,
): Promise<CompatibilityReport | null> {
  try {
    if (!process.env.GOOGLE_GENERATIVE_AI_API_KEY) {
      throw new Error("Google AI API key not configured")
    }

    const { text } = await generateText({
      model: google("gemini-2.0-flash-exp"),
      prompt: `Analyze hardware compatibility for running an AI model. Return ONLY a valid JSON object.

      Hardware Specifications:
      ${JSON.stringify(hardware, null, 2)}

      Model Requirements:
      ${JSON.stringify(model, null, 2)}

      Return this exact JSON structure:
      {
        "overallScore": <number_0_to_100>,
        "ramCompatibility": {
          "score": <number_0_to_100>,
          "status": "<excellent/good/marginal/insufficient>",
          "details": "<detailed_explanation>"
        },
        "gpuCompatibility": {
          "score": <number_0_to_100>,
          "status": "<excellent/good/marginal/insufficient>", 
          "details": "<detailed_explanation>"
        },
        "cpuCompatibility": {
          "score": <number_0_to_100>,
          "status": "<excellent/good/marginal/insufficient>",
          "details": "<detailed_explanation>"
        },
        "storageCompatibility": {
          "score": <number_0_to_100>,
          "status": "<excellent/good/marginal/insufficient>",
          "details": "<detailed_explanation>"
        },
        "recommendations": ["<specific_upgrade_suggestions>"],
        "alternativeModels": ["<lighter_model_suggestions>"],
        "optimizations": ["<quantization_and_optimization_tips>"]
      }

      Scoring Guidelines:
      - 90-100: Excellent - Hardware exceeds requirements significantly
      - 70-89: Good - Hardware meets requirements with good performance
      - 50-69: Marginal - Hardware barely meets requirements, may need optimizations
      - 0-49: Insufficient - Hardware cannot run the model effectively

      Analysis Rules:
      - Compare actual hardware vs model requirements
      - Consider performance implications
      - Provide specific, actionable recommendations
      - Suggest realistic alternative models if compatibility is poor
      - Include optimization techniques like quantization`,
    })

    const cleanedText = text.trim().replace(/```json|```/g, "")
    const parsed = JSON.parse(cleanedText)

    return parsed
  } catch (error) {
    console.error("Error generating compatibility report:", error)
    return null
  }
}
