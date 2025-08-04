"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { ScrollArea } from "@/components/ui/scroll-area" // Import ScrollArea
import {
  Loader2,
  Search,
  Sparkles,
  ExternalLink,
  Cpu,
  HardDrive,
  MemoryStick,
  Star,
  PlusCircle,
  Github,
} from "lucide-react"
import { searchModelsForTask, getModelSuggestions, type ModelRecommendation } from "../actions/model-search"
import { useToast } from "@/hooks/use-toast"

interface ModelSearchProps {
  onAddModelToCompare: (model: ModelRecommendation) => void
  taskDescription: string
  setTaskDescription: (description: string) => void
  recommendations: ModelRecommendation[] | null
  setRecommendations: (recommendations: ModelRecommendation[] | null) => void
}

export function ModelSearch({
  onAddModelToCompare,
  taskDescription,
  setTaskDescription,
  recommendations,
  setRecommendations,
}: ModelSearchProps) {
  const [isSearching, setIsSearching] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null)

  const { toast } = useToast()

  const categories = [
    { id: "text-analysis", name: "📊 Text Analysis", color: "bg-blue-500" },
    { id: "code-generation", name: "💻 Code Generation", color: "bg-green-500" },
    { id: "creative-writing", name: "✍️ Creative Writing", color: "bg-purple-500" },
    { id: "question-answering", name: "❓ Q&A Systems", color: "bg-orange-500" },
    { id: "translation", name: "🌍 Translation", color: "bg-cyan-500" },
    { id: "summarization", name: "📝 Summarization", color: "bg-pink-500" },
  ]

  const handleSearch = async () => {
    if (!taskDescription.trim()) {
      setError("Please describe what you want to do with the AI model")
      return
    }

    setIsSearching(true)
    setError(null)
    setRecommendations(null)

    try {
      const results = await searchModelsForTask(taskDescription)
      if (!results || results.length === 0) {
        throw new Error("No suitable models found for your task. Please try a different description.")
      }
      setRecommendations(results)
      toast({
        title: "Models Found!",
        description: `Found ${results.length} models for your task.`,
        variant: "default",
      })
    } catch (err) {
      setError(err instanceof Error ? err.message : "An error occurred while searching for models")
      toast({
        title: "Search Error",
        description: err instanceof Error ? err.message : "An error occurred while searching for models",
        variant: "destructive",
      })
    } finally {
      setIsSearching(false)
    }
  }

  const handleCategorySelect = async (categoryId: string) => {
    setSelectedCategory(categoryId)
    const suggestions = await getModelSuggestions(categoryId)
    if (suggestions.length > 0) {
      setTaskDescription(suggestions[0])
      toast({
        title: "Suggestion Applied",
        description: "First suggestion for the category has been pre-filled.",
        variant: "default",
      })
    }
  }

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case "Beginner":
        return "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300"
      case "Intermediate":
        return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-300"
      case "Advanced":
        return "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300"
      default:
        return "bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-300"
    }
  }

  const getPerformanceColor = (performance: string) => {
    switch (performance) {
      case "High":
        return "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300"
      case "Medium":
        return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-300"
      case "Low":
        return "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300"
      default:
        return "bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-300"
    }
  }

  return (
    <div className="space-y-8">
      {/* Search Interface */}
      <Card className="border-4 border-black dark:border-white shadow-[12px_12px_0px_0px_rgba(0,0,0,1)] dark:shadow-[12px_12px_0px_0px_rgba(255,255,255,0.2)] bg-white dark:bg-gray-800">
        <CardHeader className="bg-gradient-to-r from-indigo-500 to-purple-500 dark:from-indigo-600 dark:to-purple-600 border-b-4 border-black dark:border-white rounded-t-lg">
          <CardTitle className="flex items-center gap-3 text-2xl font-black text-white">
            <div className="p-2 bg-white dark:bg-gray-800 rounded-xl">
              <Search className="h-6 w-6 text-indigo-500" />
            </div>
            AI Model Finder
          </CardTitle>
        </CardHeader>
        <CardContent className="p-8 space-y-6">
          {/* Category Quick Select */}
          <div className="space-y-4">
            <h3 className="text-lg font-bold text-gray-900 dark:text-white">🎯 Quick Categories</h3>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
              {categories.map((category) => (
                <Button
                  key={category.id}
                  variant="outline"
                  onClick={() => handleCategorySelect(category.id)}
                  className={`h-12 text-sm font-bold border-4 border-black dark:border-white shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] dark:shadow-[4px_4px_0px_0px_rgba(255,255,255,0.2)] hover:shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] dark:hover:shadow-[6px_6px_0px_0px_rgba(255,255,255,0.3)] transition-all transform hover:-translate-y-1 ${
                    selectedCategory === category.id
                      ? category.color + " text-white"
                      : "bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                  }`}
                >
                  {category.name}
                </Button>
              ))}
            </div>
          </div>

          {/* Task Description Input */}
          <div className="space-y-4">
            <label className="text-lg font-bold text-gray-900 dark:text-white">🤖 Describe Your AI Task</label>
            <Textarea
              placeholder="Example: I need a model to analyze customer reviews and extract sentiment from them. I want to understand if customers are happy or unhappy with our products..."
              value={taskDescription}
              onChange={(e) => setTaskDescription(e.target.value)}
              rows={4}
              className="resize-none border-4 border-black dark:border-white shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] dark:shadow-[4px_4px_0px_0px_rgba(255,255,255,0.2)] text-lg font-medium focus:shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] dark:focus:shadow-[6px_6px_0px_0px_rgba(255,255,255,0.3)] transition-all bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
            />
          </div>

          {error && (
            <div className="bg-red-100 dark:bg-red-900/30 border-4 border-red-500 dark:border-red-400 rounded-xl p-6 shadow-[4px_4px_0px_0px_rgba(239,68,68,1)] dark:shadow-[4px_4px_0px_0px_rgba(248,113,113,0.3)]">
              <p className="text-red-800 dark:text-red-200 font-bold text-lg">❌ {error}</p>
            </div>
          )}

          <Button
            onClick={handleSearch}
            disabled={isSearching || !taskDescription.trim()}
            className="w-full h-16 text-xl font-black bg-gradient-to-r from-indigo-500 to-purple-500 hover:from-indigo-600 hover:to-purple-600 border-4 border-black dark:border-white shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] dark:shadow-[6px_6px_0px_0px_rgba(255,255,255,0.2)] hover:shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] dark:hover:shadow-[8px_8px_0px_0px_rgba(255,255,255,0.3)] transition-all transform hover:-translate-y-1 text-white"
          >
            {isSearching ? (
              <>
                <Loader2 className="mr-3 h-6 w-6 animate-spin" />
                Finding Perfect Models...
              </>
            ) : (
              <>
                <Sparkles className="mr-3 h-6 w-6" />
                Find AI Models
              </>
            )}
          </Button>
        </CardContent>
      </Card>

      {/* Model Recommendations */}
      {recommendations && (
        <div className="space-y-6">
          <h2 className="text-3xl font-black text-gray-900 dark:text-white text-center">
            🎯 Recommended Models for Your Task
          </h2>
          <div className="grid gap-6">
            {recommendations.map((model, index) => (
              <Card
                key={index}
                className="border-4 border-black dark:border-white shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] dark:shadow-[8px_8px_0px_0px_rgba(255,255,255,0.2)] bg-white dark:bg-gray-800 hover:shadow-[12px_12px_0px_0px_rgba(0,0,0,1)] dark:hover:shadow-[12px_12px_0px_0px_rgba(255,255,255,0.3)] transition-all transform hover:-translate-y-1"
              >
                <CardHeader className="bg-gradient-to-r from-cyan-400 to-blue-400 dark:from-cyan-500 dark:to-blue-500 border-b-4 border-black dark:border-white rounded-t-lg">
                  <CardTitle className="flex items-center justify-between text-white">
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-white dark:bg-gray-800 rounded-xl">
                        <Star className="h-6 w-6 text-cyan-500" />
                      </div>
                      <div>
                        <h3 className="text-xl font-black truncate">{model.name}</h3>
                        <p className="text-cyan-100 dark:text-cyan-200 font-medium">{model.description}</p>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Badge className={`${getDifficultyColor(model.difficulty)} border-2 font-bold px-3 py-1`}>
                        {model.difficulty}
                      </Badge>
                      <Badge className={`${getPerformanceColor(model.performance)} border-2 font-bold px-3 py-1`}>
                        {model.performance}
                      </Badge>
                    </div>
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    {/* Model Info */}
                    <div className="space-y-4">
                      <div className="bg-blue-50 dark:bg-blue-900/30 border-4 border-blue-200 dark:border-blue-600 rounded-xl p-4">
                        <h4 className="font-black text-blue-900 dark:text-blue-200 mb-2">🎯 Use Case</h4>
                        <p className="text-blue-800 dark:text-blue-300 font-medium">{model.useCase}</p>
                      </div>

                      <div className="bg-green-50 dark:bg-green-900/30 border-4 border-green-200 dark:border-green-600 rounded-xl p-4">
                        <h4 className="font-black text-green-900 dark:text-green-200 mb-3">💪 Advantages</h4>
                        <ul className="space-y-1">
                          {model.pros.map((pro, i) => (
                            <li
                              key={i}
                              className="text-green-800 dark:text-green-300 font-medium flex items-start gap-2"
                            >
                              <span className="text-green-500 mt-1">✓</span>
                              {pro}
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="bg-yellow-50 dark:bg-yellow-900/30 border-4 border-yellow-200 dark:border-yellow-600 rounded-xl p-4">
                        <h4 className="font-black text-yellow-900 dark:text-yellow-200 mb-3">⚠️ Limitations</h4>
                        <ul className="space-y-1">
                          {model.cons.map((con, i) => (
                            <li
                              key={i}
                              className="text-yellow-800 dark:text-yellow-300 font-medium flex items-start gap-2"
                            >
                              <span className="text-yellow-500 mt-1">!</span>
                              {con}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    {/* Requirements and GitHub Repos */}
                    <div className="space-y-4">
                      <div className="bg-purple-50 dark:bg-purple-900/30 border-4 border-purple-200 dark:border-purple-600 rounded-xl p-4">
                        <h4 className="font-black text-purple-900 dark:text-purple-200 mb-3">
                          🖥️ Hardware Requirements
                        </h4>
                        <div className="space-y-3">
                          <div className="flex items-center gap-3">
                            <MemoryStick className="h-5 w-5 text-purple-600" />
                            <span className="font-bold text-purple-800 dark:text-purple-300">RAM:</span>
                            <Badge className="bg-purple-200 dark:bg-purple-700 text-purple-800 dark:text-purple-200 font-bold">
                              {model.requirements.minRam}
                            </Badge>
                          </div>
                          <div className="flex items-center gap-3">
                            <Cpu className="h-5 w-5 text-purple-600" />
                            <span className="font-bold text-purple-800 dark:text-purple-300">VRAM:</span>
                            <Badge className="bg-purple-200 dark:bg-purple-700 text-purple-800 dark:text-purple-200 font-bold">
                              {model.requirements.minVram}
                            </Badge>
                          </div>
                          <div className="flex items-center gap-3">
                            <HardDrive className="h-5 w-5 text-purple-600" />
                            <span className="font-bold text-purple-800 dark:text-purple-300">Storage:</span>
                            <Badge className="bg-purple-200 dark:bg-purple-700 text-purple-800 dark:text-purple-200 font-bold">
                              {model.requirements.storage}
                            </Badge>
                          </div>
                        </div>
                      </div>

                      <div className="bg-gray-50 dark:bg-gray-700 border-4 border-gray-200 dark:border-gray-600 rounded-xl p-4">
                        <h4 className="font-black text-gray-900 dark:text-gray-200 mb-3">📦 Model Details</h4>
                        <div className="space-y-2">
                          <div className="flex justify-between">
                            <span className="font-bold text-gray-700 dark:text-gray-300">Size:</span>
                            <Badge className="bg-gray-200 dark:bg-gray-600 text-gray-800 dark:text-gray-200 font-bold">
                              {model.modelSize}
                            </Badge>
                          </div>
                        </div>
                      </div>

                      {model.githubRepos && model.githubRepos.length > 0 && (
                        <div className="bg-gray-50 dark:bg-gray-700 border-4 border-gray-200 dark:border-gray-600 rounded-xl p-4">
                          <h4 className="font-black text-gray-900 dark:text-gray-200 mb-3 flex items-center gap-2">
                            <Github className="h-5 w-5 text-gray-600 dark:text-gray-400" />
                            GitHub Repositories
                          </h4>
                          <ScrollArea className="h-32 w-full rounded-md border p-2">
                            <ul className="space-y-2">
                              {model.githubRepos.map((repo, i) => (
                                <li key={i}>
                                  <a
                                    href={repo.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex items-center gap-2 text-blue-600 dark:text-blue-400 hover:underline text-sm font-medium"
                                  >
                                    <ExternalLink className="h-4 w-4" />
                                    <span className="truncate">{repo.name}</span>
                                  </a>
                                  {repo.description && (
                                    <p className="text-xs text-gray-600 dark:text-gray-400 ml-6 truncate">
                                      {repo.description}
                                    </p>
                                  )}
                                </li>
                              ))}
                            </ul>
                          </ScrollArea>
                        </div>
                      )}

                      <div className="flex gap-4">
                        <Button
                          asChild
                          className="flex-1 h-12 text-lg font-black bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 border-4 border-black dark:border-white shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] dark:shadow-[4px_4px_0px_0px_rgba(255,255,255,0.2)] hover:shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] dark:hover:shadow-[6px_6px_0px_0px_rgba(255,255,255,0.3)] transition-all transform hover:-translate-y-1 text-white"
                        >
                          <a href={model.huggingFaceUrl} target="_blank" rel="noopener noreferrer">
                            <ExternalLink className="mr-2 h-5 w-5" />
                            View on Hugging Face
                          </a>
                        </Button>
                        <Button
                          onClick={() => onAddModelToCompare(model)}
                          type="button"
                          className="h-12 px-4 text-lg font-black bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 border-4 border-black dark:border-white shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] dark:shadow-[4px_4px_0px_0px_rgba(255,255,255,0.2)] hover:shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] dark:hover:shadow-[6px_6px_0px_0px_rgba(255,255,255,0.3)] transition-all transform hover:-translate-y-1 text-white"
                        >
                          <PlusCircle className="h-5 w-5" />
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
