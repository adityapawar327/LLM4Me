"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Loader2, Github, ExternalLink } from "lucide-react"
import { searchGitHubReposForModel, type GitHubRepo } from "../actions/github-search"
import { useToast } from "@/hooks/use-toast"

export function GithubRepoSearch() {
  const [modelIdentifier, setModelIdentifier] = useState("")
  const [repos, setRepos] = useState<GitHubRepo[] | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const { toast } = useToast()

  const handleSearch = async () => {
    if (!modelIdentifier.trim()) {
      setError("Please enter a model name or Hugging Face URL.")
      return
    }

    setIsLoading(true)
    setError(null)
    setRepos(null)

    try {
      const results = await searchGitHubReposForModel(modelIdentifier)
      setRepos(results)
      if (results.length === 0) {
        toast({
          title: "No Repos Found",
          description: "Could not find any relevant GitHub repositories for this model.",
          variant: "default",
        })
      } else {
        toast({
          title: "Search Complete",
          description: `Found ${results.length} GitHub repositories.`,
          variant: "default",
        })
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "An unexpected error occurred during search.")
      toast({
        title: "Search Error",
        description: err instanceof Error ? err.message : "An unexpected error occurred during search.",
        variant: "destructive",
      })
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="space-y-8">
      <Card className="border-4 border-black dark:border-white shadow-[12px_12px_0px_0px_rgba(0,0,0,1)] dark:shadow-[12px_12px_0px_0px_rgba(255,255,255,0.2)] bg-white dark:bg-gray-800">
        <CardHeader className="bg-gradient-to-r from-purple-500 to-pink-500 dark:from-purple-600 dark:to-pink-600 border-b-4 border-black dark:border-white rounded-t-lg">
          <CardTitle className="flex items-center gap-3 text-2xl font-black text-white">
            <div className="p-2 bg-white dark:bg-gray-800 rounded-xl">
              <Github className="h-6 w-6 text-purple-500" strokeWidth="2" />
            </div>
            GitHub Repository Finder
          </CardTitle>
        </CardHeader>
        <CardContent className="p-8 space-y-6">
          <div className="space-y-4">
            <Label htmlFor="model-github" className="text-lg font-bold text-gray-900 dark:text-white">
              🔗 Hugging Face Model Name or URL
            </Label>
            <Input
              id="model-github"
              placeholder="e.g., microsoft/DialoGPT-medium or Llama-2-7b-chat-hf"
              value={modelIdentifier}
              onChange={(e) => setModelIdentifier(e.target.value)}
              className="border-4 border-black dark:border-white shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] dark:shadow-[4px_4px_0px_0px_rgba(255,255,255,0.2)] text-lg font-medium h-14 focus:shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] dark:focus:shadow-[6px_6px_0px_0px_rgba(255,255,255,0.3)] transition-all bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
            />
            <div className="bg-blue-50 dark:bg-blue-900/30 border-4 border-blue-200 dark:border-blue-400 rounded-xl p-4">
              <p className="text-sm text-blue-800 dark:text-blue-200 font-medium">
                💡 <strong>Tip:</strong> Enter the full Hugging Face URL (e.g.,
                `https://huggingface.co/microsoft/DialoGPT-medium`) or just the model name (e.g.,
                `microsoft/DialoGPT-medium` or `Llama-2-7b-chat-hf`).
              </p>
            </div>
          </div>

          {error && (
            <div className="bg-red-100 dark:bg-red-900/30 border-4 border-red-500 dark:border-red-400 rounded-xl p-6 shadow-[4px_4px_0px_0px_rgba(239,68,68,1)] dark:shadow-[4px_4px_0px_0px_rgba(248,113,113,0.3)]">
              <p className="text-red-800 dark:text-red-200 font-bold text-lg">❌ {error}</p>
            </div>
          )}

          <Button
            onClick={handleSearch}
            disabled={isLoading || !modelIdentifier.trim()}
            className="w-full h-16 text-xl font-black bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 border-4 border-black dark:border-white shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] dark:shadow-[6px_6px_0px_0px_rgba(255,255,255,0.2)] hover:shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] dark:hover:shadow-[8px_8px_0px_0px_rgba(255,255,255,0.3)] transition-all transform hover:-translate-y-1 text-white"
          >
            {isLoading ? (
              <>
                <Loader2 className="mr-3 h-6 w-6 animate-spin" />
                Searching GitHub...
              </>
            ) : (
              <>
                <Github className="mr-3 h-6 w-6" strokeWidth="2" />
                Search GitHub
              </>
            )}
          </Button>
        </CardContent>
      </Card>

      {/* GitHub Search Results */}
      {repos && (
        <div className="space-y-6">
          <h2 className="text-3xl font-black text-gray-900 dark:text-white text-center">
            <Github className="inline-block h-8 w-8 mr-2 text-gray-700 dark:text-gray-300" strokeWidth="2" />
            Found GitHub Repositories
          </h2>
          {repos.length === 0 ? (
            <Card className="border-4 border-black dark:border-white shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] dark:shadow-[8px_8px_0px_0px_rgba(255,255,255,0.2)] bg-white dark:bg-gray-800">
              <CardContent className="p-6 text-center text-gray-700 dark:text-gray-300 font-medium text-lg">
                No repositories found for "{modelIdentifier}". Try a different model name or URL.
              </CardContent>
            </Card>
          ) : (
            <div className="grid gap-6">
              {repos.map((repo, index) => (
                <Card
                  key={index}
                  className="border-4 border-black dark:border-white shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] dark:shadow-[8px_8px_0px_0px_rgba(255,255,255,0.2)] bg-white dark:bg-gray-800 hover:shadow-[12px_12px_0px_0px_rgba(0,0,0,1)] dark:hover:shadow-[12px_12px_0px_0px_rgba(255,255,255,0.3)] transition-all transform hover:-translate-y-1"
                >
                  <CardHeader className="bg-gradient-to-r from-gray-700 to-gray-900 dark:from-gray-600 dark:to-gray-800 border-b-4 border-black dark:border-white rounded-t-lg">
                    <CardTitle className="flex items-center justify-between text-white">
                      <div className="flex items-center gap-3">
                        <Github className="h-6 w-6 text-white" strokeWidth="2" />
                        <h3 className="text-xl font-black truncate">{repo.name}</h3>
                      </div>
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="p-6 space-y-4">
                    {repo.description && (
                      <p className="text-gray-700 dark:text-gray-300 font-medium">{repo.description}</p>
                    )}
                    <Button
                      asChild
                      className="w-full h-12 text-lg font-black bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 border-4 border-black dark:border-white shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] dark:shadow-[4px_4px_0px_0px_rgba(255,255,255,0.2)] hover:shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] dark:hover:shadow-[6px_6px_0px_0px_rgba(255,255,255,0.3)] transition-all transform hover:-translate-y-1 text-white"
                    >
                      <a href={repo.url} target="_blank" rel="noopener noreferrer">
                        <ExternalLink className="mr-2 h-5 w-5" />
                        View on GitHub
                      </a>
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  )
}
