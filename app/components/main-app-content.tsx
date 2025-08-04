"use client"

import { useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuLabel,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu"
import {
  Loader2,
  Cpu,
  Zap,
  Brain,
  Sparkles,
  Search,
  Target,
  Save,
  FolderOpen,
  Trash2,
  Github,
  TrendingUp,
} from "lucide-react"
import { parseHardwareSpecs, type HardwareSpecs } from "../actions/analyze-hardware"
import { analyzeHuggingFaceModel, type ModelRequirements } from "../actions/analyze-model"
import { generateCompatibilityReport, type CompatibilityReport } from "../actions/compatibility-engine"
import { CompatibilityDashboard } from "./compatibility-dashboard"
import { HardwareDisplay } from "./hardware-display"
import { ModelSearch } from "./model-search"
import { ModelComparisonTable } from "./model-comparison-table"
import { GithubRepoSearch } from "./github-repo-search"
import { UpdatesTimeline } from "./updates-timeline"
import type { ModelRecommendation } from "../actions/model-search"
import { useToast } from "@/hooks/use-toast"

interface SavedConfig {
  id: string
  name: string
  hardwareInput: string
  modelUrl: string
  hardwareSpecs: HardwareSpecs | null
  modelRequirements: ModelRequirements | null
  compatibilityReport: CompatibilityReport | null
  timestamp: number
}

interface MainAppContentProps {
  hardwareInput: string
  setHardwareInput: (value: string) => void
  modelUrl: string
  setModelUrl: (value: string) => void
  isAnalyzing: boolean
  setIsAnalyzing: (value: boolean) => void
  hardwareSpecs: HardwareSpecs | null
  setHardwareSpecs: (value: HardwareSpecs | null) => void
  modelRequirements: ModelRequirements | null
  setModelRequirements: (value: ModelRequirements | null) => void
  compatibilityReport: CompatibilityReport | null
  setCompatibilityReport: (value: CompatibilityReport | null) => void
  error: string | null
  setError: (value: string | null) => void
  currentStep: string
  setCurrentStep: (value: string) => void
  activeTab: string
  setActiveTab: (value: string) => void
  savedConfigs: SavedConfig[]
  setSavedConfigs: (value: SavedConfig[]) => void
  modelsToCompare: ModelRecommendation[]
  setModelsToCompare: (value: ModelRecommendation[]) => void
  taskDescription: string
  setTaskDescription: (value: string) => void
  recommendations: ModelRecommendation[] | null
  setRecommendations: (value: ModelRecommendation[] | null) => void
}

export default function MainAppContent({
  hardwareInput,
  setHardwareInput,
  modelUrl,
  setModelUrl,
  isAnalyzing,
  setIsAnalyzing,
  hardwareSpecs,
  setHardwareSpecs,
  modelRequirements,
  setModelRequirements,
  compatibilityReport,
  setCompatibilityReport,
  error,
  setError,
  currentStep,
  setCurrentStep,
  activeTab,
  setActiveTab,
  savedConfigs,
  setSavedConfigs,
  modelsToCompare,
  setModelsToCompare,
  taskDescription,
  setTaskDescription,
  recommendations,
  setRecommendations,
}: MainAppContentProps) {
  const { toast } = useToast()

  useEffect(() => {
    const storedConfigs = localStorage.getItem("ai_checker_configs")
    if (storedConfigs) {
      setSavedConfigs(JSON.parse(storedConfigs))
    }
  }, [setSavedConfigs])

  const handleAnalyze = async () => {
    if (!hardwareInput.trim() || !modelUrl.trim()) {
      setError("Please provide both hardware specifications and model URL")
      return
    }

    setIsAnalyzing(true)
    setError(null)
    setCompatibilityReport(null)
    setCurrentStep("Parsing hardware specifications...")

    try {
      const hardware = await parseHardwareSpecs(hardwareInput)
      if (!hardware) {
        throw new Error("Could not parse hardware specifications. Please check your input format.")
      }
      setHardwareSpecs(hardware)
      setCurrentStep("Analyzing model requirements...")

      const model = await analyzeHuggingFaceModel(modelUrl)
      if (!model) {
        throw new Error("Could not analyze model requirements. Please check the model URL.")
      }
      setModelRequirements(model)
      setCurrentStep("Generating compatibility report...")

      const report = await generateCompatibilityReport(hardware, model)
      if (!report) {
        throw new Error("Could not generate compatibility report. Please try again.")
      }
      setCompatibilityReport(report)
      setCurrentStep("")
    } catch (err) {
      setError(err instanceof Error ? err.message : "An unexpected error occurred during analysis")
      setCurrentStep("")
    } finally {
      setIsAnalyzing(false)
    }
  }

  const handleReset = () => {
    setHardwareInput("")
    setModelUrl("")
    setHardwareSpecs(null)
    setModelRequirements(null)
    setCompatibilityReport(null)
    setError(null)
    setCurrentStep("")
    setTaskDescription("")
    setRecommendations(null)
  }

  const handleSaveConfig = () => {
    if (!hardwareSpecs || !modelRequirements || !compatibilityReport) {
      setError("Please run an analysis first before saving.")
      return
    }

    const configName = prompt("Enter a name for this configuration:")
    if (configName) {
      const newConfig: SavedConfig = {
        id: Date.now().toString(),
        name: configName,
        hardwareInput,
        modelUrl,
        hardwareSpecs,
        modelRequirements,
        compatibilityReport,
        timestamp: Date.now(),
      }
      const updatedConfigs = [...savedConfigs, newConfig]
      setSavedConfigs(updatedConfigs)
      localStorage.setItem("ai_checker_configs", JSON.stringify(updatedConfigs))
      toast({
        title: "Configuration Saved",
        description: "Your configuration has been successfully saved!",
        variant: "default",
      })
    }
  }

  const handleLoadConfig = (config: SavedConfig) => {
    setHardwareInput(config.hardwareInput)
    setModelUrl(config.modelUrl)
    setHardwareSpecs(config.hardwareSpecs)
    setModelRequirements(config.modelRequirements)
    setCompatibilityReport(config.compatibilityReport)
    setError(null)
    setCurrentStep("")
    setActiveTab("compatibility")
    setTaskDescription("")
    setRecommendations(null)
  }

  const handleDeleteConfig = (id: string) => {
    if (confirm("Are you sure you want to delete this configuration?")) {
      const updatedConfigs = savedConfigs.filter((config) => config.id !== id)
      setSavedConfigs(updatedConfigs)
      localStorage.setItem("ai_checker_configs", JSON.stringify(updatedConfigs))
      toast({
        title: "Configuration Deleted",
        description: "The configuration has been removed.",
        variant: "default",
      })
    }
  }

  const handleAddModelToCompare = (model: ModelRecommendation) => {
    if (!modelsToCompare.some((m) => m.name === model.name)) {
      setModelsToCompare((prev) => [...prev, model])
      toast({
        title: "Model Added!",
        description: `${model.name} added to comparison!`,
        variant: "default",
      })
      setActiveTab("compare")
    } else {
      toast({
        title: "Already Added",
        description: `${model.name} is already in the comparison list.`,
        variant: "destructive",
      })
    }
  }

  const handleRemoveModelFromCompare = (modelName: string) => {
    setModelsToCompare((prev) => prev.filter((model) => model.name !== modelName))
  }

  return (
    <div className="max-w-7xl mx-auto space-y-8 bg-yellow-300 dark:bg-gray-900 min-h-screen p-4">
      {/* Header */}
      <div className="text-center py-12">
        <div className="inline-flex items-center gap-4 mb-8">
          <div className="p-4 bg-purple-500 rounded-none shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] border-4 border-black transform hover:scale-105 transition-transform rotate-3">
            <Brain className="h-12 w-12 text-white" strokeWidth="2" />
          </div>
          <div className="p-4 bg-blue-500 rounded-none shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] border-4 border-black transform hover:scale-105 transition-transform -rotate-2">
            <Cpu className="h-12 w-12 text-white" strokeWidth="2" />
          </div>
          <div className="p-4 bg-green-500 rounded-none shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] border-4 border-black transform hover:scale-105 transition-transform rotate-1">
            <Zap className="h-12 w-12 text-white" strokeWidth="2" />
          </div>
        </div>
        <h1 className="text-6xl font-black text-black dark:text-white mb-6 tracking-tight">
          AI Hardware
          <span className="block bg-gradient-to-r from-purple-500 to-pink-500 text-white px-4 py-2 transform -rotate-1 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] border-4 border-black mt-4">
            COMPATIBILITY CHECKER
          </span>
        </h1>
        <p className="text-xl text-black dark:text-white max-w-4xl mx-auto font-black leading-relaxed">
          🚀 Find the perfect AI models for your hardware, get compatibility reports, and discover new possibilities!
        </p>
      </div>

      {/* Main Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="flex flex-wrap justify-center p-2 gap-4 bg-white dark:bg-gray-800 border-4 border-black dark:border-white shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] dark:shadow-[4px_4px_0px_0px_rgba(255,255,255,0.2)] rounded-none">
          <TabsTrigger
            value="compatibility"
            className="flex-1 h-12 px-6 py-3 text-lg font-black border-2 border-black dark:border-white rounded-none bg-white dark:bg-gray-800 text-black dark:text-white
shadow-[2px_2px_0px_0px_rgba(0,0,0,0.2)] dark:shadow-[2px_2px_0px_0px_rgba(255,255,255,0.1)]
hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,0.3)] dark:hover:shadow-[4px_4px_0px_0px_rgba(255,255,255,0.2)] hover:-translate-y-0.5
transition-all transform
data-[state=active]:bg-gradient-to-r data-[state=active]:text-white
data-[state=active]:shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] dark:data-[state=active]:shadow-[6px_6px_0px_0px_rgba(255,255,255,0.3)]
data-[state=active]:-translate-y-1 data-[state=active]:from-orange-500 data-[state=active]:to-red-500"
          >
            <Target className="mr-2 h-5 w-5" strokeWidth="2" />
            Compatibility Check
          </TabsTrigger>
          <TabsTrigger
            value="search"
            className="flex-1 h-12 px-6 py-3 text-lg font-black border-2 border-black dark:border-white rounded-none bg-white dark:bg-gray-800 text-black dark:text-white
shadow-[2px_2px_0px_0px_rgba(0,0,0,0.2)] dark:shadow-[2px_2px_0px_0px_rgba(255,255,255,0.1)]
hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,0.3)] dark:hover:shadow-[4px_4px_0px_0px_rgba(255,255,255,0.2)] hover:-translate-y-0.5
transition-all transform
data-[state=active]:bg-gradient-to-r data-[state=active]:text-white
data-[state=active]:shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] dark:data-[state=active]:shadow-[6px_6px_0px_0px_rgba(255,255,255,0.3)]
data-[state=active]:-translate-y-1 data-[state=active]:from-indigo-500 data-[state=active]:to-purple-500"
          >
            <Search className="mr-2 h-5 w-5" strokeWidth="2" />
            Find Models
          </TabsTrigger>
          <TabsTrigger
            value="compare"
            className="flex-1 h-12 px-6 py-3 text-lg font-black border-2 border-black dark:border-white rounded-none bg-white dark:bg-gray-800 text-black dark:text-white
shadow-[2px_2px_0px_0px_rgba(0,0,0,0.2)] dark:shadow-[2px_2px_0px_0px_rgba(255,255,255,0.1)]
hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,0.3)] dark:hover:shadow-[4px_4px_0px_0px_rgba(255,255,255,0.2)] hover:-translate-y-0.5
transition-all transform
data-[state=active]:bg-gradient-to-r data-[state=active]:text-white
data-[state=active]:shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] dark:data-[state=active]:shadow-[6px_6px_0px_0px_rgba(255,255,255,0.3)]
data-[state=active]:-translate-y-1 data-[state=active]:from-cyan-500 data-[state=active]:to-blue-500"
          >
            <Cpu className="mr-2 h-5 w-5" strokeWidth="2" />
            Compare Models
          </TabsTrigger>
          <TabsTrigger
            value="github"
            className="flex-1 h-12 px-6 py-3 text-lg font-black border-2 border-black dark:border-white rounded-none bg-white dark:bg-gray-800 text-black dark:text-white
shadow-[2px_2px_0px_0px_rgba(0,0,0,0.2)] dark:shadow-[2px_2px_0px_0px_rgba(255,255,255,0.1)]
hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,0.3)] dark:hover:shadow-[4px_4px_0px_0px_rgba(255,255,255,0.2)] hover:-translate-y-0.5
transition-all transform
data-[state=active]:bg-gradient-to-r data-[state=active]:text-white
data-[state=active]:shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] dark:data-[state=active]:shadow-[6px_6px_0px_0px_rgba(255,255,255,0.3)]
data-[state=active]:-translate-y-1 data-[state=active]:from-gray-700 data-[state=active]:to-gray-900"
          >
            <Github className="mr-2 h-5 w-5" strokeWidth="2" />
            GitHub Repos
          </TabsTrigger>
          <TabsTrigger
            value="updates"
            className="flex-1 h-12 px-6 py-3 text-lg font-black border-2 border-black dark:border-white rounded-none bg-white dark:bg-gray-800 text-black dark:text-white
shadow-[2px_2px_0px_0px_rgba(0,0,0,0.2)] dark:shadow-[2px_2px_0px_0px_rgba(255,255,255,0.1)]
hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,0.3)] dark:hover:shadow-[4px_4px_0px_0px_rgba(255,255,255,0.2)] hover:-translate-y-0.5
transition-all transform
data-[state=active]:bg-gradient-to-r data-[state=active]:text-white
data-[state=active]:shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] dark:data-[state=active]:shadow-[6px_6px_0px_0px_rgba(255,255,255,0.3)]
data-[state=active]:-translate-y-1 data-[state=active]:from-green-500 data-[state=active]:to-emerald-500"
          >
            <TrendingUp className="mr-2 h-5 w-5" strokeWidth="2" />
            Updates & News
          </TabsTrigger>
        </TabsList>

        <TabsContent value="compatibility" className="space-y-8">
          {/* Compatibility Checker */}
          <Card className="w-full border-4 border-black dark:border-white shadow-[12px_12px_0px_0px_rgba(0,0,0,1)] dark:shadow-[12px_12px_0px_0px_rgba(255,255,255,0.2)] bg-white dark:bg-gray-800 rounded-none">
            <CardHeader className="bg-gradient-to-r from-orange-500 to-red-500 dark:from-orange-600 dark:to-red-600 border-b-4 border-black dark:border-white rounded-none">
              <CardTitle className="flex items-center gap-3 text-2xl font-black text-white">
                <div className="p-2 bg-white dark:bg-gray-800 rounded-none border-2 border-black dark:border-white">
                  <Sparkles className="h-6 w-6 text-orange-500" strokeWidth="2" />
                </div>
                Hardware Analysis Center
              </CardTitle>
              <CardDescription className="text-orange-100 dark:text-orange-200 font-black text-lg">
                Enter your PC specifications and the Hugging Face model you want to run
              </CardDescription>
            </CardHeader>
            <CardContent className="p-8 space-y-8">
              <div className="grid lg:grid-cols-2 gap-8">
                <div className="space-y-4">
                  <Label htmlFor="hardware" className="text-lg font-black text-black dark:text-white">
                    🖥️ Hardware Specifications
                  </Label>
                  <Textarea
                    id="hardware"
                    placeholder="Example: 16GB DDR4 RAM, RTX 4060 8GB, Intel i7-12700K, 1TB NVMe SSD, Windows 11"
                    value={hardwareInput}
                    onChange={(e) => setHardwareInput(e.target.value)}
                    rows={5}
                    className="resize-none border-4 border-black dark:border-white shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] dark:shadow-[4px_4px_0px_0px_rgba(255,255,255,0.2)] text-lg font-bold focus:shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] dark:focus:shadow-[6px_6px_0px_0px_rgba(255,255,255,0.3)] transition-all bg-white dark:bg-gray-700 text-black dark:text-white rounded-none"
                  />
                </div>
                <div className="space-y-4">
                  <Label htmlFor="model" className="text-lg font-black text-black dark:text-white">
                    🤖 Hugging Face Model
                  </Label>
                  <Input
                    id="model"
                    placeholder="https://huggingface.co/microsoft/DialoGPT-medium"
                    value={modelUrl}
                    onChange={(e) => setModelUrl(e.target.value)}
                    className="border-4 border-black dark:border-white shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] dark:shadow-[4px_4px_0px_0px_rgba(255,255,255,0.2)] text-lg font-bold h-14 focus:shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] dark:focus:shadow-[6px_6px_0px_0px_rgba(255,255,255,0.3)] transition-all bg-white dark:bg-gray-700 text-black dark:text-white rounded-none"
                  />
                  <div className="bg-blue-100 dark:bg-blue-900/30 border-4 border-blue-500 dark:border-blue-400 rounded-none p-4 shadow-[4px_4px_0px_0px_rgba(59,130,246,1)] dark:shadow-[4px_4px_0px_0px_rgba(96,165,250,0.3)]">
                    <p className="text-sm text-blue-800 dark:text-blue-200 font-black">
                      💡 <strong>Tip:</strong> Enter the full Hugging Face URL or just the model name (e.g.,
                      microsoft/DialoGPT-medium)
                    </p>
                  </div>
                </div>
              </div>

              {error && (
                <div className="bg-red-100 dark:bg-red-900/30 border-4 border-red-500 dark:border-red-400 rounded-none p-6 shadow-[4px_4px_0px_0px_rgba(239,68,68,1)] dark:shadow-[4px_4px_0px_0px_rgba(248,113,113,0.3)]">
                  <p className="text-red-800 dark:text-red-200 font-black text-lg">❌ {error}</p>
                </div>
              )}

              {isAnalyzing && currentStep && (
                <div className="bg-blue-100 dark:bg-blue-900/30 border-4 border-blue-500 dark:border-blue-400 rounded-none p-6 shadow-[4px_4px_0px_0px_rgba(59,130,246,1)] dark:shadow-[4px_4px_0px_0px_rgba(96,165,250,0.3)]">
                  <div className="flex items-center gap-3">
                    <Loader2 className="h-6 w-6 animate-spin text-blue-600 dark:text-blue-400" strokeWidth="2" />
                    <p className="text-blue-800 dark:text-blue-200 font-black text-lg">🔄 {currentStep}</p>
                  </div>
                </div>
              )}

              <div className="flex gap-6">
                <Button
                  onClick={handleAnalyze}
                  disabled={isAnalyzing || !hardwareInput.trim() || !modelUrl.trim()}
                  className="flex-1 h-16 text-xl font-black bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 border-4 border-black dark:border-white shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] dark:shadow-[6px_6px_0px_0px_rgba(255,255,255,0.2)] hover:shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] dark:hover:shadow-[8px_8px_0px_0px_rgba(255,255,255,0.3)] transition-all transform hover:-translate-y-1 text-white rounded-none"
                >
                  {isAnalyzing ? (
                    <>
                      <Loader2 className="mr-3 h-6 w-6 animate-spin" strokeWidth="2" />
                      ANALYZING MAGIC...
                    </>
                  ) : (
                    <>
                      <Zap className="mr-3 h-6 w-6" strokeWidth="2" />
                      ANALYZE COMPATIBILITY
                    </>
                  )}
                </Button>
                <Button
                  variant="outline"
                  onClick={handleReset}
                  className="h-16 px-8 text-lg font-black border-4 border-black dark:border-white shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] dark:shadow-[6px_6px_0px_0px_rgba(255,255,255,0.2)] hover:shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] dark:hover:shadow-[8px_8px_0px_0px_rgba(255,255,255,0.3)] transition-all transform hover:-translate-y-1 bg-white dark:bg-gray-800 text-black dark:text-white rounded-none"
                >
                  RESET
                </Button>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button
                      variant="outline"
                      className="h-16 px-8 text-lg font-black border-4 border-black dark:border-white shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] dark:shadow-[6px_6px_0px_0px_rgba(255,255,255,0.2)] hover:shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] dark:hover:shadow-[8px_8px_0px_0px_rgba(255,255,255,0.3)] transition-all transform hover:-translate-y-1 bg-white dark:bg-gray-800 text-black dark:text-white rounded-none"
                    >
                      <FolderOpen className="mr-2 h-5 w-5" strokeWidth="2" />
                      CONFIGS
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent className="w-64 border-4 border-black dark:border-white shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] dark:shadow-[4px_4px_0px_0px_rgba(255,255,255,0.2)] bg-white dark:bg-gray-800 rounded-none">
                    <DropdownMenuLabel className="font-black text-black dark:text-white">
                      SAVED CONFIGURATIONS
                    </DropdownMenuLabel>
                    <DropdownMenuSeparator className="bg-gray-200 dark:bg-gray-700" />
                    {savedConfigs.length === 0 ? (
                      <DropdownMenuItem className="text-gray-500 dark:text-gray-400 font-bold" disabled>
                        No saved configs
                      </DropdownMenuItem>
                    ) : (
                      savedConfigs.map((config) => (
                        <DropdownMenuItem
                          key={config.id}
                          onClick={() => handleLoadConfig(config)}
                          className="flex items-center justify-between text-black dark:text-white hover:bg-gray-100 dark:hover:bg-gray-700 font-bold"
                        >
                          <span>{config.name}</span>
                          <Trash2
                            className="h-4 w-4 text-red-500 hover:text-red-700"
                            onClick={(e) => {
                              e.stopPropagation()
                              handleDeleteConfig(config.id)
                            }}
                            strokeWidth="2"
                          />
                        </DropdownMenuItem>
                      ))
                    )}
                    <DropdownMenuSeparator className="bg-gray-200 dark:bg-gray-700" />
                    <DropdownMenuItem
                      onClick={handleSaveConfig}
                      className="font-black text-green-600 dark:text-green-400 hover:bg-green-50 dark:hover:bg-green-900/30"
                    >
                      <Save className="mr-2 h-4 w-4" strokeWidth="2" /> SAVE CURRENT CONFIG
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            </CardContent>
          </Card>

          {/* Hardware Display */}
          {hardwareSpecs && <HardwareDisplay hardware={hardwareSpecs} />}

          {/* Compatibility Results */}
          {compatibilityReport && modelRequirements && (
            <CompatibilityDashboard report={compatibilityReport} model={modelRequirements} />
          )}
        </TabsContent>

        <TabsContent value="search">
          <ModelSearch
            onAddModelToCompare={handleAddModelToCompare}
            taskDescription={taskDescription}
            setTaskDescription={setTaskDescription}
            recommendations={recommendations}
            setRecommendations={setRecommendations}
          />
        </TabsContent>

        <TabsContent value="compare">
          <ModelComparisonTable models={modelsToCompare} onRemoveModel={handleRemoveModelFromCompare} />
        </TabsContent>

        <TabsContent value="github">
          <GithubRepoSearch />
        </TabsContent>

        <TabsContent value="updates">
          <UpdatesTimeline />
        </TabsContent>
      </Tabs>
    </div>
  )
}
