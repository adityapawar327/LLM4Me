"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Badge } from "@/components/ui/badge"
import { XCircle, ExternalLink, Cpu, HardDrive, MemoryStick, Star } from "lucide-react"
import type { ModelRecommendation } from "../actions/model-search"

interface ModelComparisonTableProps {
  models: ModelRecommendation[]
  onRemoveModel: (modelName: string) => void
}

export function ModelComparisonTable({ models, onRemoveModel }: ModelComparisonTableProps) {
  if (models.length === 0) {
    return (
      <Card className="border-4 border-black dark:border-white shadow-[12px_12px_0px_0px_rgba(0,0,0,1)] dark:shadow-[12px_12px_0px_0px_rgba(255,255,255,0.2)] bg-white dark:bg-gray-800">
        <CardHeader className="bg-gradient-to-r from-indigo-500 to-purple-500 dark:from-indigo-600 dark:to-purple-600 border-b-4 border-black dark:border-white rounded-t-lg">
          <CardTitle className="flex items-center gap-3 text-2xl font-black text-white">
            <div className="p-2 bg-white dark:bg-gray-800 rounded-xl">
              <Star className="h-6 w-6 text-indigo-500" />
            </div>
            Model Comparison
          </CardTitle>
        </CardHeader>
        <CardContent className="p-8 text-center text-gray-700 dark:text-gray-300 font-medium text-lg">
          Add models from the "Find Models" tab to compare them side-by-side!
        </CardContent>
      </Card>
    )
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
    <Card className="border-4 border-black dark:border-white shadow-[12px_12px_0px_0px_rgba(0,0,0,1)] dark:shadow-[12px_12px_0px_0px_rgba(255,255,255,0.2)] bg-white dark:bg-gray-800">
      <CardHeader className="bg-gradient-to-r from-indigo-500 to-purple-500 dark:from-indigo-600 dark:to-purple-600 border-b-4 border-black dark:border-white rounded-t-lg">
        <CardTitle className="flex items-center gap-3 text-2xl font-black text-white">
          <div className="p-2 bg-white dark:bg-gray-800 rounded-xl">
            <Star className="h-6 w-6 text-indigo-500" />
          </div>
          Model Comparison
        </CardTitle>
      </CardHeader>
      <CardContent className="p-6">
        <ScrollArea className="w-full h-[600px] rounded-lg border-4 border-gray-200 dark:border-gray-700 p-4">
          <div className="flex flex-col gap-6">
            {" "}
            {/* Changed to flex-col for vertical stacking */}
            {models.map((model, index) => (
              <div
                key={model.name}
                className="w-full bg-white dark:bg-gray-800 border-4 border-gray-200 dark:border-gray-700 rounded-xl p-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,0.1)] dark:shadow-[4px_4px_0px_0px_rgba(255,255,255,0.05)] relative"
              >
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => onRemoveModel(model.name)}
                  type="button"
                  className="absolute top-2 right-2 h-8 w-8 rounded-full bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400 hover:bg-red-200 dark:hover:bg-red-800"
                >
                  <XCircle className="h-4 w-4" strokeWidth="2" />
                </Button>
                <h3 className="text-xl font-black text-gray-900 dark:text-white mb-2 truncate">{model.name}</h3>
                <p className="text-gray-700 dark:text-gray-300 text-sm mb-4">{model.description}</p>

                <div className="flex flex-wrap gap-2 mb-4">
                  <Badge className={`${getDifficultyColor(model.difficulty)} border-2 font-bold px-3 py-1`}>
                    {model.difficulty}
                  </Badge>
                  <Badge className={`${getPerformanceColor(model.performance)} border-2 font-bold px-3 py-1`}>
                    {model.performance}
                  </Badge>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  {" "}
                  {/* Added grid for internal layout */}
                  <div className="space-y-3">
                    <h4 className="font-black text-gray-900 dark:text-white">Hardware Requirements:</h4>
                    <div className="flex items-center gap-2">
                      <MemoryStick className="h-4 w-4 text-purple-600" />
                      <span className="font-bold text-gray-700 dark:text-gray-300">RAM:</span>
                      <Badge className="bg-purple-200 dark:bg-purple-700 text-purple-800 dark:text-purple-200 font-bold">
                        {model.requirements.minRam}
                      </Badge>
                    </div>
                    <div className="flex items-center gap-2">
                      <Cpu className="h-4 w-4 text-purple-600" />
                      <span className="font-bold text-gray-700 dark:text-gray-300">VRAM:</span>
                      <Badge className="bg-purple-200 dark:bg-purple-700 text-purple-800 dark:text-purple-200 font-bold">
                        {model.requirements.minVram}
                      </Badge>
                    </div>
                    <div className="flex items-center gap-2">
                      <HardDrive className="h-4 w-4 text-purple-600" />
                      <span className="font-bold text-gray-700 dark:text-gray-300">Storage:</span>
                      <Badge className="bg-purple-200 dark:bg-purple-700 text-purple-800 dark:text-purple-200 font-bold">
                        {model.requirements.storage}
                      </Badge>
                    </div>
                  </div>
                  <div className="space-y-3">
                    <h4 className="font-black text-gray-900 dark:text-white">Model Details:</h4>
                    <div className="flex justify-between items-center">
                      <span className="font-bold text-gray-700 dark:text-gray-300">Size:</span>
                      <Badge className="bg-gray-200 dark:bg-gray-600 text-gray-800 dark:text-gray-200 font-bold">
                        {model.modelSize}
                      </Badge>
                    </div>
                  </div>
                </div>

                <div className="space-y-3 mt-4">
                  <h4 className="font-black text-gray-900 dark:text-white">Advantages:</h4>
                  <ul className="space-y-1 text-sm text-gray-700 dark:text-gray-300">
                    {model.pros.map((pro, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className="text-green-500">✓</span> {pro}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-3 mt-4">
                  <h4 className="font-black text-gray-900 dark:text-white">Limitations:</h4>
                  <ul className="space-y-1 text-sm text-gray-700 dark:text-gray-300">
                    {model.cons.map((con, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className="text-red-500">✗</span> {con}
                      </li>
                    ))}
                  </ul>
                </div>

                <Button
                  asChild
                  className="w-full h-10 text-md font-black bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 border-4 border-black dark:border-white shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] dark:shadow-[4px_4px_0px_0px_rgba(255,255,255,0.2)] hover:shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] dark:hover:shadow-[6px_6px_0px_0px_rgba(255,255,255,0.3)] transition-all transform hover:-translate-y-1 text-white mt-6"
                >
                  <a href={model.huggingFaceUrl} target="_blank" rel="noopener noreferrer">
                    <ExternalLink className="mr-2 h-5 w-5" />
                    View on HF
                  </a>
                </Button>
              </div>
            ))}
          </div>
        </ScrollArea>
      </CardContent>
    </Card>
  )
}
