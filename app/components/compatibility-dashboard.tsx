import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { CheckCircle, AlertTriangle, XCircle, TrendingUp, Lightbulb, Zap, Settings, Target, Rocket } from "lucide-react"
import type { CompatibilityReport } from "../actions/compatibility-engine"
import type { ModelRequirements } from "../actions/analyze-model"

interface CompatibilityDashboardProps {
  report: CompatibilityReport
  model: ModelRequirements
}

export function CompatibilityDashboard({ report, model }: CompatibilityDashboardProps) {
  const getStatusIcon = (status: string) => {
    switch (status) {
      case "excellent":
        return <CheckCircle className="h-5 w-5 text-green-600 dark:text-green-400" />
      case "good":
        return <CheckCircle className="h-5 w-5 text-blue-600 dark:text-blue-400" />
      case "marginal":
        return <AlertTriangle className="h-5 w-5 text-yellow-600 dark:text-yellow-400" />
      case "insufficient":
        return <XCircle className="h-5 w-5 text-red-600 dark:text-red-400" />
      default:
        return null
    }
  }

  const getStatusColors = (status: string) => {
    switch (status) {
      case "excellent":
        return {
          bg: "bg-green-100 dark:bg-green-900/30",
          border: "border-green-400 dark:border-green-500",
          text: "text-green-800 dark:text-green-200",
          progress: "bg-green-500",
        }
      case "good":
        return {
          bg: "bg-blue-100 dark:bg-blue-900/30",
          border: "border-blue-400 dark:border-blue-500",
          text: "text-blue-800 dark:text-blue-200",
          progress: "bg-blue-500",
        }
      case "marginal":
        return {
          bg: "bg-yellow-100 dark:bg-yellow-900/30",
          border: "border-yellow-400 dark:border-yellow-500",
          text: "text-yellow-800 dark:text-yellow-200",
          progress: "bg-yellow-500",
        }
      case "insufficient":
        return {
          bg: "bg-red-100 dark:bg-red-900/30",
          border: "border-red-400 dark:border-red-500",
          text: "text-red-800 dark:text-red-200",
          progress: "bg-red-500",
        }
      default:
        return {
          bg: "bg-gray-100 dark:bg-gray-800",
          border: "border-gray-400 dark:border-gray-500",
          text: "text-gray-800 dark:text-gray-200",
          progress: "bg-gray-500",
        }
    }
  }

  const getOverallStatus = (score: number) => {
    if (score >= 90) return { text: "🚀 EXCELLENT", colors: getStatusColors("excellent"), emoji: "🎉" }
    if (score >= 70) return { text: "✅ GOOD", colors: getStatusColors("good"), emoji: "👍" }
    if (score >= 50) return { text: "⚠️ MARGINAL", colors: getStatusColors("marginal"), emoji: "🤔" }
    return { text: "❌ INSUFFICIENT", colors: getStatusColors("insufficient"), emoji: "😬" }
  }

  const overallStatus = getOverallStatus(report.overallScore)

  return (
    <div className="space-y-8">
      {/* Overall Compatibility Score */}
      <Card className="border-4 border-black dark:border-white shadow-[12px_12px_0px_0px_rgba(0,0,0,1)] dark:shadow-[12px_12px_0px_0px_rgba(255,255,255,0.2)] bg-white dark:bg-gray-800 transition-colors duration-300">
        <CardHeader className="bg-gradient-to-r from-purple-500 to-pink-500 dark:from-purple-600 dark:to-pink-600 border-b-4 border-black dark:border-white rounded-t-lg">
          <CardTitle className="flex items-center justify-between text-white">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-white dark:bg-gray-800 rounded-xl">
                <Target className="h-6 w-6 text-purple-500" />
              </div>
              <span className="text-2xl font-black">Compatibility Report: {model.name}</span>
            </div>
            <Badge
              className={`${overallStatus.colors.bg} ${overallStatus.colors.text} border-4 ${overallStatus.colors.border} text-lg font-black px-4 py-2 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] dark:shadow-[4px_4px_0px_0px_rgba(255,255,255,0.2)] rounded-full`}
            >
              {overallStatus.text}
            </Badge>
          </CardTitle>
        </CardHeader>
        <CardContent className="p-8">
          <div className="space-y-8">
            <div className="text-center">
              <div className="text-8xl font-black mb-4 text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-600 dark:from-purple-400 dark:to-pink-400">
                {report.overallScore}%
              </div>
              <div className="text-4xl mb-6">{overallStatus.emoji}</div>
              <div className="max-w-md mx-auto">
                <Progress
                  value={report.overallScore}
                  className="h-6 border-4 border-black dark:border-white shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] dark:shadow-[4px_4px_0px_0px_rgba(255,255,255,0.2)] bg-gray-200 dark:bg-gray-700"
                />
              </div>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { name: "RAM", data: report.ramCompatibility, icon: "💾" },
                { name: "GPU", data: report.gpuCompatibility, icon: "🎮" },
                { name: "CPU", data: report.cpuCompatibility, icon: "🧠" },
                { name: "Storage", data: report.storageCompatibility, icon: "💿" },
              ].map((component) => {
                const colors = getStatusColors(component.data.status)
                return (
                  <div
                    key={component.name}
                    className={`${colors.bg} border-4 ${colors.border} rounded-2xl p-6 shadow-[4px_4px_0px_0px_rgba(0,0,0,0.3)] dark:shadow-[4px_4px_0px_0px_rgba(255,255,255,0.1)] transition-colors duration-300`}
                  >
                    <div className="flex items-center gap-3 mb-4">
                      <span className="text-2xl">{component.icon}</span>
                      <span className={`font-black text-xl ${colors.text}`}>{component.name}</span>
                      {getStatusIcon(component.data.status)}
                    </div>
                    <div className="space-y-3">
                      <Progress
                        value={component.data.score}
                        className="h-4 border-2 border-black dark:border-white bg-gray-200 dark:bg-gray-600"
                      />
                      <div className={`text-2xl font-black ${colors.text}`}>{component.data.score}%</div>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Detailed Analysis Grid */}
      <div className="grid lg:grid-cols-2 gap-8">
        {/* Component Details */}
        <Card className="border-4 border-black dark:border-white shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] dark:shadow-[8px_8px_0px_0px_rgba(255,255,255,0.2)] bg-white dark:bg-gray-800 transition-colors duration-300">
          <CardHeader className="bg-gradient-to-r from-blue-500 to-cyan-500 dark:from-blue-600 dark:to-cyan-600 border-b-4 border-black dark:border-white rounded-t-lg">
            <CardTitle className="flex items-center gap-3 text-white">
              <div className="p-2 bg-white dark:bg-gray-800 rounded-xl">
                <Settings className="h-6 w-6 text-blue-500" />
              </div>
              <span className="text-xl font-black">Component Analysis</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="p-6 space-y-4">
            {[
              { name: "RAM", data: report.ramCompatibility, emoji: "💾" },
              { name: "GPU", data: report.gpuCompatibility, emoji: "🎮" },
              { name: "CPU", data: report.cpuCompatibility, emoji: "🧠" },
              { name: "Storage", data: report.storageCompatibility, emoji: "💿" },
            ].map((component) => {
              const colors = getStatusColors(component.data.status)
              return (
                <div
                  key={component.name}
                  className={`${colors.bg} border-4 ${colors.border} rounded-xl p-4 shadow-[2px_2px_0px_0px_rgba(0,0,0,0.3)] dark:shadow-[2px_2px_0px_0px_rgba(255,255,255,0.1)] transition-colors duration-300`}
                >
                  <div className="flex items-center gap-3 mb-3">
                    <span className="text-xl">{component.emoji}</span>
                    <span className={`font-black text-lg ${colors.text}`}>{component.name} Analysis</span>
                    {getStatusIcon(component.data.status)}
                  </div>
                  <p className={`text-sm font-medium ${colors.text}`}>{component.data.details}</p>
                </div>
              )
            })}
          </CardContent>
        </Card>

        {/* Model Requirements */}
        <Card className="border-4 border-black dark:border-white shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] dark:shadow-[8px_8px_0px_0px_rgba(255,255,255,0.2)] bg-white dark:bg-gray-800 transition-colors duration-300">
          <CardHeader className="bg-gradient-to-r from-green-500 to-emerald-500 dark:from-green-600 dark:to-emerald-600 border-b-4 border-black dark:border-white rounded-t-lg">
            <CardTitle className="flex items-center gap-3 text-white">
              <div className="p-2 bg-white dark:bg-gray-800 rounded-xl">
                <Rocket className="h-6 w-6 text-green-500" />
              </div>
              <span className="text-xl font-black">Model Requirements</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="p-6">
            <div className="space-y-4">
              {[
                { label: "Model Size", value: `${model.modelSize}GB`, emoji: "📦" },
                { label: "Framework", value: model.framework, emoji: "🔧" },
                { label: "Min RAM", value: `${model.minRam}GB`, emoji: "💾" },
                { label: "Recommended RAM", value: `${model.recommendedRam}GB`, emoji: "💾" },
                { label: "Min VRAM", value: `${model.minVram}GB`, emoji: "🎮" },
                { label: "Recommended VRAM", value: `${model.recommendedVram}GB`, emoji: "🎮" },
                { label: "Storage Needed", value: `${model.minStorage}GB`, emoji: "💿" },
              ].map((req, index) => (
                <div
                  key={index}
                  className="flex justify-between items-center py-2 border-b-2 border-gray-200 dark:border-gray-600"
                >
                  <span className="font-bold text-gray-700 dark:text-gray-300 flex items-center gap-2">
                    <span>{req.emoji}</span>
                    {req.label}:
                  </span>
                  <Badge className="bg-gray-800 dark:bg-gray-200 text-white dark:text-gray-800 border-2 border-gray-600 dark:border-gray-400 font-bold px-3 py-1 rounded-full">
                    {req.value}
                  </Badge>
                </div>
              ))}

              <div className="pt-4 border-t-4 border-gray-200 dark:border-gray-600">
                <span className="font-black text-gray-700 dark:text-gray-300 flex items-center gap-2 mb-3">
                  <span>⚡</span>
                  Quantization Options:
                </span>
                <div className="flex flex-wrap gap-2">
                  {model.quantizationOptions.map((option, index) => (
                    <Badge
                      key={index}
                      className="bg-blue-100 dark:bg-blue-800 text-blue-800 dark:text-blue-200 border-2 border-blue-300 dark:border-blue-600 font-bold px-3 py-1 rounded-full"
                    >
                      {option}
                    </Badge>
                  ))}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Recommendations Grid */}
      <div className="grid md:grid-cols-3 gap-6">
        {report.recommendations.length > 0 && (
          <Card className="border-4 border-black dark:border-white shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] dark:shadow-[8px_8px_0px_0px_rgba(255,255,255,0.2)] bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/30 dark:to-blue-800/30 transition-colors duration-300">
            <CardHeader className="bg-gradient-to-r from-blue-600 to-blue-700 dark:from-blue-700 dark:to-blue-800 border-b-4 border-black dark:border-white rounded-t-lg">
              <CardTitle className="flex items-center gap-3 text-white">
                <div className="p-2 bg-white dark:bg-gray-800 rounded-xl">
                  <TrendingUp className="h-5 w-5 text-blue-600" />
                </div>
                <span className="font-black">🚀 Upgrade Recommendations</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <ul className="space-y-3">
                {report.recommendations.map((rec, index) => (
                  <li
                    key={index}
                    className="flex items-start gap-3 bg-white dark:bg-gray-700 border-2 border-blue-300 dark:border-blue-600 rounded-lg p-3 shadow-[2px_2px_0px_0px_rgba(59,130,246,0.3)] dark:shadow-[2px_2px_0px_0px_rgba(96,165,250,0.2)] transition-colors duration-300"
                  >
                    <div className="w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="text-white text-xs font-bold">{index + 1}</span>
                    </div>
                    <span className="text-sm font-medium text-blue-900 dark:text-blue-200">{rec}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        )}

        {report.optimizations.length > 0 && (
          <Card className="border-4 border-black dark:border-white shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] dark:shadow-[8px_8px_0px_0px_rgba(255,255,255,0.2)] bg-gradient-to-br from-yellow-50 to-yellow-100 dark:from-yellow-900/30 dark:to-yellow-800/30 transition-colors duration-300">
            <CardHeader className="bg-gradient-to-r from-yellow-500 to-orange-500 dark:from-yellow-600 dark:to-orange-600 border-b-4 border-black dark:border-white rounded-t-lg">
              <CardTitle className="flex items-center gap-3 text-white">
                <div className="p-2 bg-white dark:bg-gray-800 rounded-xl">
                  <Zap className="h-5 w-5 text-yellow-600" />
                </div>
                <span className="font-black">⚡ Optimization Tips</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <ul className="space-y-3">
                {report.optimizations.map((opt, index) => (
                  <li
                    key={index}
                    className="flex items-start gap-3 bg-white dark:bg-gray-700 border-2 border-yellow-300 dark:border-yellow-600 rounded-lg p-3 shadow-[2px_2px_0px_0px_rgba(245,158,11,0.3)] dark:shadow-[2px_2px_0px_0px_rgba(251,191,36,0.2)] transition-colors duration-300"
                  >
                    <div className="w-6 h-6 bg-yellow-500 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <Zap className="h-3 w-3 text-white" />
                    </div>
                    <span className="text-sm font-medium text-yellow-900 dark:text-yellow-200">{opt}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        )}

        {report.alternativeModels.length > 0 && (
          <Card className="border-4 border-black dark:border-white shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] dark:shadow-[8px_8px_0px_0px_rgba(255,255,255,0.2)] bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/30 dark:to-green-800/30 transition-colors duration-300">
            <CardHeader className="bg-gradient-to-r from-green-500 to-emerald-500 dark:from-green-600 dark:to-emerald-600 border-b-4 border-black dark:border-white rounded-t-lg">
              <CardTitle className="flex items-center gap-3 text-white">
                <div className="p-2 bg-white dark:bg-gray-800 rounded-xl">
                  <Lightbulb className="h-5 w-5 text-green-600" />
                </div>
                <span className="font-black">💡 Alternative Models</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <ul className="space-y-3">
                {report.alternativeModels.map((alt, index) => (
                  <li
                    key={index}
                    className="flex items-start gap-3 bg-white dark:bg-gray-700 border-2 border-green-300 dark:border-green-600 rounded-lg p-3 shadow-[2px_2px_0px_0px_rgba(34,197,94,0.3)] dark:shadow-[2px_2px_0px_0px_rgba(74,222,128,0.2)] transition-colors duration-300"
                  >
                    <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <Lightbulb className="h-3 w-3 text-white" />
                    </div>
                    <span className="text-sm font-medium text-green-900 dark:text-green-200">{alt}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}
