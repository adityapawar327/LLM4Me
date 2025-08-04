"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Loader2,
  Clock,
  Zap,
  Bug,
  Star,
  Newspaper,
  Search,
  Plus,
  X,
  ExternalLink,
  TrendingUp,
  Calendar,
  Filter,
} from "lucide-react"
import {
  getLatestLLMUpdates,
  getModelTimeline,
  searchModelUpdates,
  type LLMUpdate,
  type ModelTimeline,
} from "../actions/llm-updates"
import { useToast } from "@/hooks/use-toast"

export function UpdatesTimeline() {
  const [latestUpdates, setLatestUpdates] = useState<LLMUpdate[]>([])
  const [trackedModels, setTrackedModels] = useState<ModelTimeline[]>([])
  const [searchResults, setSearchResults] = useState<LLMUpdate[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [searchQuery, setSearchQuery] = useState("")
  const [newModelName, setNewModelName] = useState("")
  const [isAddingModel, setIsAddingModel] = useState(false)
  const [activeFilter, setActiveFilter] = useState<string>("all")

  const { toast } = useToast()

  useEffect(() => {
    loadLatestUpdates()
    loadTrackedModels()
  }, [])

  const loadLatestUpdates = async () => {
    setIsLoading(true)
    try {
      const updates = await getLatestLLMUpdates()
      setLatestUpdates(updates)
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to load latest updates",
        variant: "destructive",
      })
    } finally {
      setIsLoading(false)
    }
  }

  const loadTrackedModels = () => {
    const stored = localStorage.getItem("tracked_models")
    if (stored) {
      setTrackedModels(JSON.parse(stored))
    }
  }

  const saveTrackedModels = (models: ModelTimeline[]) => {
    localStorage.setItem("tracked_models", JSON.stringify(models))
    setTrackedModels(models)
  }

  const handleAddModel = async () => {
    if (!newModelName.trim()) return

    setIsAddingModel(true)
    try {
      const timeline = await getModelTimeline(newModelName.trim())
      if (timeline) {
        const updatedModels = [...trackedModels, timeline]
        saveTrackedModels(updatedModels)
        setNewModelName("")
        toast({
          title: "Model Added",
          description: `${timeline.modelName} is now being tracked!`,
          variant: "default",
        })
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to add model to tracking",
        variant: "destructive",
      })
    } finally {
      setIsAddingModel(false)
    }
  }

  const handleRemoveModel = (modelName: string) => {
    const updatedModels = trackedModels.filter((model) => model.modelName !== modelName)
    saveTrackedModels(updatedModels)
    toast({
      title: "Model Removed",
      description: `${modelName} is no longer being tracked`,
      variant: "default",
    })
  }

  const handleSearch = async () => {
    if (!searchQuery.trim()) return

    setIsLoading(true)
    try {
      const results = await searchModelUpdates(searchQuery)
      setSearchResults(results)
    } catch (error) {
      toast({
        title: "Search Error",
        description: "Failed to search for updates",
        variant: "destructive",
      })
    } finally {
      setIsLoading(false)
    }
  }

  const getUpdateIcon = (type: string) => {
    switch (type) {
      case "release":
        return <Star className="h-5 w-5 text-yellow-500" />
      case "update":
        return <TrendingUp className="h-5 w-5 text-blue-500" />
      case "fix":
        return <Bug className="h-5 w-5 text-red-500" />
      case "feature":
        return <Zap className="h-5 w-5 text-green-500" />
      case "news":
        return <Newspaper className="h-5 w-5 text-purple-500" />
      default:
        return <Clock className="h-5 w-5 text-gray-500" />
    }
  }

  const getImportanceColor = (importance: string) => {
    switch (importance) {
      case "critical":
        return "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300 border-red-300 dark:border-red-600"
      case "high":
        return "bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-300 border-orange-300 dark:border-orange-600"
      case "medium":
        return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-300 border-yellow-300 dark:border-yellow-600"
      case "low":
        return "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300 border-green-300 dark:border-green-600"
      default:
        return "bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-300 border-gray-300 dark:border-gray-600"
    }
  }

  const filterUpdates = (updates: LLMUpdate[]) => {
    if (activeFilter === "all") return updates
    return updates.filter((update) => update.type === activeFilter)
  }

  const UpdateCard = ({ update }: { update: LLMUpdate }) => (
    <Card className="border-4 border-black dark:border-white shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] dark:shadow-[4px_4px_0px_0px_rgba(255,255,255,0.2)] bg-white dark:bg-gray-800 hover:shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] dark:hover:shadow-[6px_6px_0px_0px_rgba(255,255,255,0.3)] transition-all transform hover:-translate-y-1">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-3">
            {getUpdateIcon(update.type)}
            <div>
              <CardTitle className="text-lg font-black text-gray-900 dark:text-white">{update.title}</CardTitle>
              {update.modelName && (
                <p className="text-sm font-bold text-gray-600 dark:text-gray-400">{update.modelName}</p>
              )}
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Badge className={`${getImportanceColor(update.importance)} font-bold border-2`}>{update.importance}</Badge>
            <Badge className="bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200 font-bold border-2 border-gray-400 dark:border-gray-600">
              <Calendar className="h-3 w-3 mr-1" />
              {new Date(update.date).toLocaleDateString()}
            </Badge>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <p className="text-gray-700 dark:text-gray-300 font-medium">{update.description}</p>

        {update.version && (
          <Badge className="bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-300 font-bold border-2 border-blue-300 dark:border-blue-600">
            v{update.version}
          </Badge>
        )}

        <div className="flex flex-wrap gap-2">
          {update.tags.map((tag, index) => (
            <Badge
              key={index}
              className="bg-purple-100 dark:bg-purple-900/30 text-purple-800 dark:text-purple-300 font-bold border-2 border-purple-300 dark:border-purple-600"
            >
              {tag}
            </Badge>
          ))}
        </div>

        {update.url && (
          <Button
            asChild
            variant="outline"
            className="w-full border-4 border-black dark:border-white shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] dark:shadow-[2px_2px_0px_0px_rgba(255,255,255,0.2)] hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] dark:hover:shadow-[4px_4px_0px_0px_rgba(255,255,255,0.3)] transition-all transform hover:-translate-y-0.5 font-bold bg-transparent"
          >
            <a href={update.url} target="_blank" rel="noopener noreferrer">
              <ExternalLink className="mr-2 h-4 w-4" />
              Read More
            </a>
          </Button>
        )}
      </CardContent>
    </Card>
  )

  return (
    <div className="space-y-8">
      <Card className="border-4 border-black dark:border-white shadow-[12px_12px_0px_0px_rgba(0,0,0,1)] dark:shadow-[12px_12px_0px_0px_rgba(255,255,255,0.2)] bg-white dark:bg-gray-800">
        <CardHeader className="bg-gradient-to-r from-indigo-500 to-purple-500 dark:from-indigo-600 dark:to-purple-600 border-b-4 border-black dark:border-white rounded-t-lg">
          <CardTitle className="flex items-center gap-3 text-2xl font-black text-white">
            <div className="p-2 bg-white dark:bg-gray-800 rounded-xl">
              <TrendingUp className="h-6 w-6 text-indigo-500" />
            </div>
            LLM Updates & Timeline
          </CardTitle>
        </CardHeader>
        <CardContent className="p-6">
          <Tabs defaultValue="latest" className="w-full">
            <TabsList className="grid w-full grid-cols-3 mb-6">
              <TabsTrigger value="latest" className="font-bold">
                Latest Updates
              </TabsTrigger>
              <TabsTrigger value="tracked" className="font-bold">
                Tracked Models
              </TabsTrigger>
              <TabsTrigger value="search" className="font-bold">
                Search Updates
              </TabsTrigger>
            </TabsList>

            <TabsContent value="latest" className="space-y-6">
              <div className="flex items-center justify-between">
                <h3 className="text-xl font-black text-gray-900 dark:text-white">Latest LLM News & Updates</h3>
                <div className="flex items-center gap-2">
                  <Filter className="h-5 w-5 text-gray-600 dark:text-gray-400" />
                  <select
                    value={activeFilter}
                    onChange={(e) => setActiveFilter(e.target.value)}
                    className="border-2 border-black dark:border-white rounded-lg px-3 py-1 font-bold bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                  >
                    <option value="all">All Types</option>
                    <option value="release">Releases</option>
                    <option value="update">Updates</option>
                    <option value="fix">Bug Fixes</option>
                    <option value="feature">Features</option>
                    <option value="news">News</option>
                  </select>
                </div>
              </div>

              {isLoading ? (
                <div className="flex items-center justify-center py-12">
                  <Loader2 className="h-8 w-8 animate-spin text-indigo-500" />
                  <span className="ml-3 text-lg font-bold text-gray-700 dark:text-gray-300">Loading updates...</span>
                </div>
              ) : (
                <div className="grid gap-6">
                  {filterUpdates(latestUpdates).map((update) => (
                    <UpdateCard key={update.id} update={update} />
                  ))}
                </div>
              )}
            </TabsContent>

            <TabsContent value="tracked" className="space-y-6">
              <div className="flex items-center gap-4">
                <Input
                  placeholder="Enter model name (e.g., microsoft/DialoGPT-medium)"
                  value={newModelName}
                  onChange={(e) => setNewModelName(e.target.value)}
                  className="flex-1 border-4 border-black dark:border-white shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] dark:shadow-[2px_2px_0px_0px_rgba(255,255,255,0.2)] font-medium"
                />
                <Button
                  onClick={handleAddModel}
                  disabled={isAddingModel || !newModelName.trim()}
                  className="h-12 px-6 font-black bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 border-4 border-black dark:border-white shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] dark:shadow-[4px_4px_0px_0px_rgba(255,255,255,0.2)] hover:shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] dark:hover:shadow-[6px_6px_0px_0px_rgba(255,255,255,0.3)] transition-all transform hover:-translate-y-1 text-white"
                >
                  {isAddingModel ? <Loader2 className="h-5 w-5 animate-spin" /> : <Plus className="h-5 w-5" />}
                </Button>
              </div>

              {trackedModels.length === 0 ? (
                <Card className="border-4 border-gray-200 dark:border-gray-700 shadow-[4px_4px_0px_0px_rgba(0,0,0,0.1)] dark:shadow-[4px_4px_0px_0px_rgba(255,255,255,0.1)] bg-gray-50 dark:bg-gray-800">
                  <CardContent className="p-8 text-center">
                    <Clock className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                    <p className="text-lg font-bold text-gray-600 dark:text-gray-400">No models tracked yet</p>
                    <p className="text-gray-500 dark:text-gray-500">Add a model above to start tracking its updates!</p>
                  </CardContent>
                </Card>
              ) : (
                <div className="space-y-6">
                  {trackedModels.map((model) => (
                    <Card
                      key={model.modelName}
                      className="border-4 border-black dark:border-white shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] dark:shadow-[8px_8px_0px_0px_rgba(255,255,255,0.2)] bg-white dark:bg-gray-800"
                    >
                      <CardHeader className="bg-gradient-to-r from-cyan-400 to-blue-400 dark:from-cyan-500 dark:to-blue-500 border-b-4 border-black dark:border-white rounded-t-lg">
                        <CardTitle className="flex items-center justify-between text-white">
                          <div className="flex items-center gap-3">
                            <div className="p-2 bg-white dark:bg-gray-800 rounded-xl">
                              <Star className="h-6 w-6 text-cyan-500" />
                            </div>
                            <div>
                              <h3 className="text-xl font-black">{model.modelName}</h3>
                              <p className="text-cyan-100 dark:text-cyan-200 font-medium">
                                Last updated: {new Date(model.lastUpdated).toLocaleDateString()}
                              </p>
                            </div>
                          </div>
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => handleRemoveModel(model.modelName)}
                            className="text-white hover:bg-white/20 rounded-full"
                          >
                            <X className="h-5 w-5" />
                          </Button>
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="p-6">
                        <ScrollArea className="h-96 w-full">
                          <div className="space-y-4">
                            {model.updates.map((update) => (
                              <UpdateCard key={update.id} update={update} />
                            ))}
                          </div>
                        </ScrollArea>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              )}
            </TabsContent>

            <TabsContent value="search" className="space-y-6">
              <div className="flex items-center gap-4">
                <Input
                  placeholder="Search for model updates, features, fixes..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="flex-1 border-4 border-black dark:border-white shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] dark:shadow-[2px_2px_0px_0px_rgba(255,255,255,0.2)] font-medium"
                  onKeyPress={(e) => e.key === "Enter" && handleSearch()}
                />
                <Button
                  onClick={handleSearch}
                  disabled={isLoading || !searchQuery.trim()}
                  className="h-12 px-6 font-black bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 border-4 border-black dark:border-white shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] dark:shadow-[4px_4px_0px_0px_rgba(255,255,255,0.2)] hover:shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] dark:hover:shadow-[6px_6px_0px_0px_rgba(255,255,255,0.3)] transition-all transform hover:-translate-y-1 text-white"
                >
                  {isLoading ? <Loader2 className="h-5 w-5 animate-spin" /> : <Search className="h-5 w-5" />}
                </Button>
              </div>

              {searchResults.length > 0 && (
                <div className="space-y-6">
                  <h3 className="text-xl font-black text-gray-900 dark:text-white">
                    Search Results for "{searchQuery}"
                  </h3>
                  <div className="grid gap-6">
                    {searchResults.map((update) => (
                      <UpdateCard key={update.id} update={update} />
                    ))}
                  </div>
                </div>
              )}
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  )
}
