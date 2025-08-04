"use server"

import { google } from "@ai-sdk/google"
import { generateText } from "ai"

export interface ModelRecommendation {
  name: string
  description: string
  useCase: string
  modelSize: string
  requirements: {
    minRam: string
    minVram: string
    storage: string
  }
  pros: string[]
  cons: string[]
  huggingFaceUrl: string
  difficulty: "Beginner" | "Intermediate" | "Advanced"
  performance: "Low" | "Medium" | "High"
}

export async function searchModelsForTask(taskDescription: string): Promise<ModelRecommendation[] | null> {
  try {
    if (!process.env.GOOGLE_GENERATIVE_AI_API_KEY) {
      throw new Error("Google AI API key not configured")
    }

    const { text } = await generateText({
      model: google("gemini-2.0-flash-exp"),
      prompt: `You are an AI model recommendation expert. Based on the user's task description, recommend 5-7 suitable local LLM models that can run on consumer hardware.

      User's Task: "${taskDescription}"

      Return ONLY a valid JSON array with this exact structure:
      [
        {
          "name": "model_name",
          "description": "brief_description_of_model",
          "useCase": "specific_use_case_for_this_task",
          "modelSize": "size_in_GB",
          "requirements": {
            "minRam": "minimum_ram_needed",
            "minVram": "minimum_vram_needed", 
            "storage": "storage_space_needed"
          },
          "pros": ["advantage_1", "advantage_2", "advantage_3"],
          "cons": ["limitation_1", "limitation_2"],
          "huggingFaceUrl": "https://huggingface.co/model_path",
          "difficulty": "Beginner/Intermediate/Advanced",
          "performance": "Low/Medium/High"
        }
      ]

      Focus on:
      - Models that can run locally on consumer hardware
      - Popular, well-maintained models from Hugging Face
      - Different sizes (small, medium, large) for different hardware capabilities
      - Specific relevance to the user's task
      - Realistic hardware requirements
      - Include models like: Llama 2/3, Mistral, CodeLlama, Phi-3, Gemma, etc.

      Make sure all URLs are real Hugging Face model paths.`,
    })

    const cleanedText = text.trim().replace(/```json|```/g, "")
    const recommendations = JSON.parse(cleanedText)

    return Array.isArray(recommendations) ? recommendations : null
  } catch (error) {
    console.error("Error searching models:", error)
    return null
  }
}

export async function getModelSuggestions(category: string): Promise<string[]> {
  const suggestions: Record<string, string[]> = {
    "text-analysis": [
      "I need to analyze customer reviews and extract sentiment",
      "I want to classify documents into categories",
      "I need to extract key information from legal documents",
      "I want to analyze social media posts for trends",
    ],
    "code-generation": [
      "I need help with Python code generation and debugging",
      "I want to generate SQL queries from natural language",
      "I need assistance with JavaScript and web development",
      "I want to create documentation from code comments",
    ],
    "creative-writing": [
      "I need help writing creative stories and narratives",
      "I want to generate marketing copy and advertisements",
      "I need assistance with blog posts and articles",
      "I want to create dialogue for characters",
    ],
    "question-answering": [
      "I need a model to answer questions about my documents",
      "I want to create a chatbot for customer support",
      "I need help with research and fact-checking",
      "I want to build a knowledge base assistant",
    ],
    translation: [
      "I need to translate documents between languages",
      "I want to localize content for different regions",
      "I need real-time translation capabilities",
      "I want to translate technical documentation",
    ],
    summarization: [
      "I need to summarize long research papers",
      "I want to create executive summaries of reports",
      "I need to condense meeting transcripts",
      "I want to summarize news articles and blogs",
    ],
  }

  return suggestions[category] || []
}
