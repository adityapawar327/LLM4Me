"use server"

import { google } from "@ai-sdk/google"
import { generateText } from "ai"

export interface GitHubRepo {
  name: string
  description: string | null
  url: string
}

export async function searchGitHubReposForModel(modelIdentifier: string): Promise<GitHubRepo[]> {
  try {
    if (!process.env.GOOGLE_GENERATIVE_AI_API_KEY) {
      throw new Error("Google AI API key not configured")
    }

    const { text } = await generateText({
      model: google("gemini-2.0-flash-exp"),
      prompt: `You are an expert in AI models and their associated open-source projects. Given a model identifier (name or Hugging Face URL), identify relevant GitHub repositories that demonstrate public usage, examples, integrations, or community projects where this model is implemented or applied. Prioritize well-known or actively maintained projects. Return ONLY a valid JSON array of up to 3 repositories with the following exact structure. If no relevant repositories are found, return an empty array.

      Required JSON structure:
      [
        {
          "name": "<repository_full_name_e.g._owner/repo>",
          "description": "<brief_description_of_repo_or_null>",
          "url": "<full_github_url>"
        }
      ]

      Model Identifier: "${modelIdentifier}"

      Rules:
      - Focus on projects that show practical application or integration.
      - Ensure URLs are valid GitHub repository links (e.g., https://github.com/owner/repo).
      - Provide a concise description if available, otherwise null.
      - Limit to a maximum of 3 repositories.
      - Return ONLY the JSON array, no additional text or markdown fences.`,
    })

    const cleanedText = text.trim().replace(/```json|```/g, "")
    const parsed = JSON.parse(cleanedText)

    return Array.isArray(parsed) ? parsed : []
  } catch (error) {
    console.error("Error searching GitHub repos with Gemini:", error)
    return []
  }
}
