"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import {
  Brain,
  Cpu,
  CheckCircle,
  Search,
  Target,
  Lightbulb,
  Rocket,
  Github,
  MessageSquare,
  HelpCircle,
  Sparkles,
  ArrowRight,
  Play,
  Star,
  Users,
  Zap,
  TrendingUp,
  Award,
  Shield,
} from "lucide-react"
import type { HardwareSpecs } from "./actions/analyze-hardware"
import type { ModelRequirements } from "./actions/analyze-model"
import type { CompatibilityReport } from "./actions/compatibility-engine"
import type { ModelRecommendation } from "./actions/model-search"
import { useToast } from "@/hooks/use-toast"
import MainAppContent from "./components/main-app-content"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Badge } from "@/components/ui/badge"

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

export default function HomePage() {
  const [showMainApp, setShowMainApp] = useState(false)
  const [hardwareInput, setHardwareInput] = useState("")
  const [modelUrl, setModelUrl] = useState("")
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [hardwareSpecs, setHardwareSpecs] = useState<HardwareSpecs | null>(null)
  const [modelRequirements, setModelRequirements] = useState<ModelRequirements | null>(null)
  const [compatibilityReport, setCompatibilityReport] = useState<CompatibilityReport | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [currentStep, setCurrentStep] = useState<string>("")
  const [activeTab, setActiveTab] = useState("compatibility")
  const [savedConfigs, setSavedConfigs] = useState<SavedConfig[]>([])
  const [modelsToCompare, setModelsToCompare] = useState<ModelRecommendation[]>([])
  const [taskDescription, setTaskDescription] = useState("")
  const [recommendations, setRecommendations] = useState<ModelRecommendation[] | null>(null)

  // State for dynamic "How It Works" section
  const [activeFeatureIndex, setActiveFeatureIndex] = useState(0)

  // Static stats
  const staticStats = {
    models: 15000,
    users: 50000,
    analyses: 125000
  }

  const { toast } = useToast()

  useEffect(() => {
    const storedConfigs = localStorage.getItem("ai_checker_configs")
    if (storedConfigs) {
      setSavedConfigs(JSON.parse(storedConfigs))
    }
  }, [])

  const features = [
    {
      title: "Input Your Hardware",
      icon: <Cpu className="h-10 w-10 text-white" strokeWidth="2" />,
      description:
        "Simply provide your PC's specifications (RAM, GPU, CPU, Storage, OS). Our intelligent parser will accurately detect your system's capabilities.",
      gradient: "from-blue-500 to-cyan-500 dark:from-blue-400 dark:to-cyan-400",
      iconBgColor: "bg-blue-500",
      borderColor: "border-blue-500",
    },
    {
      title: "Select an AI Model",
      icon: <Brain className="h-10 w-10 text-white" strokeWidth="2" />,
      description:
        "Choose from a vast library of AI models on Hugging Face. You can search by task, explore popular options, or directly input a model URL.",
      gradient: "from-purple-500 to-pink-500 dark:from-purple-400 dark:to-pink-400",
      iconBgColor: "bg-purple-500",
      borderColor: "border-purple-500",
    },
    {
      title: "Get Instant Report",
      icon: <CheckCircle className="h-10 w-10 text-white" strokeWidth="2" />,
      description:
        "Receive a comprehensive compatibility report, including performance scores, detailed analysis, and personalized recommendations for upgrades or optimizations.",
      gradient: "from-green-500 to-emerald-500 dark:from-green-400 dark:to-emerald-400",
      iconBgColor: "bg-green-500",
      borderColor: "border-green-500",
    },
  ]

  const whyChooseUs = [
    {
      title: "Precision Analysis",
      description:
        "Our AI-powered engine provides highly accurate compatibility reports tailored to your exact hardware.",
      icon: <Target className="h-10 w-10 text-white" strokeWidth="2" />,
      gradient: "from-red-500 to-orange-500",
      borderColor: "border-red-500",
    },
    {
      title: "Vast Model Library",
      description: "Access and analyze thousands of open-source AI models from Hugging Face, constantly updated.",
      icon: <Search className="h-10 w-10 text-white" strokeWidth="2" />,
      gradient: "from-blue-500 to-cyan-500",
      borderColor: "border-blue-500",
    },
    {
      title: "Actionable Insights",
      description:
        "Get clear recommendations for upgrades, optimizations, and alternative models to maximize performance.",
      icon: <Lightbulb className="h-10 w-10 text-white" strokeWidth="2" />,
      gradient: "from-yellow-500 to-orange-500",
      borderColor: "border-yellow-500",
    },
    {
      title: "Community Driven",
      description: "Explore real-world GitHub implementations and learn from how others are using AI models.",
      icon: <Github className="h-10 w-10 text-white" strokeWidth="2" />,
      gradient: "from-gray-700 to-gray-900",
      borderColor: "border-gray-700",
    },
  ]

  const testimonials = [
    {
      quote:
        "LLM4Me saved me hours of research! The compatibility report was spot on and helped me choose the right model for my old GPU.",
      author: "Alex P.",
      role: "AI Enthusiast",
      rating: 5,
    },
    {
      quote:
        "As a developer, finding the perfect model for local deployment is crucial. This tool is a game-changer for quick and accurate assessments.",
      author: "Maria S.",
      role: "Software Engineer",
      rating: 5,
    },
    {
      quote:
        "The model comparison feature is incredibly useful. I can now easily see the trade-offs between different LLMs without digging through documentation.",
      author: "Chris L.",
      role: "Data Scientist",
      rating: 5,
    },
  ]

  const faqs = [
    {
      question: "What kind of hardware specifications can I input?",
      answer:
        "You can input details about your RAM (amount, type), GPU (model, VRAM), CPU (model, cores, architecture), storage (available space, type), and operating system. Our AI will parse this information.",
    },
    {
      question: "Where do you get the AI model requirements from?",
      answer:
        "We fetch model data and requirements directly from Hugging Face, including their model cards and associated metadata, to provide the most accurate analysis.",
    },
    {
      question: "Is my data saved or shared?",
      answer:
        "Your hardware specifications and model URLs are processed in real-time for analysis. You have the option to save configurations locally in your browser for future use, but we do not store or share your data on our servers.",
    },
    {
      question: "What if my hardware is insufficient?",
      answer:
        "If your hardware is insufficient, the report will provide specific recommendations for upgrades (e.g., more RAM, a better GPU) and suggest lighter alternative models that might run on your current setup. It also offers optimization tips like quantization.",
    },
    {
      question: "How accurate are the compatibility scores?",
      answer:
        "Our compatibility scores are generated by an advanced AI model that analyzes your hardware against the model's requirements, considering various factors for performance estimation. While highly accurate, real-world performance can vary based on software optimizations and specific workloads.",
    },
  ]

  const trustIndicators = [
    {
      icon: <Users className="h-6 w-6" strokeWidth="2" />,
      text: "50,000+ Active Users",
      color: "text-blue-600 dark:text-blue-400",
    },
    {
      icon: <Shield className="h-6 w-6" strokeWidth="2" />,
      text: "Enterprise Security",
      color: "text-green-600 dark:text-green-400",
    },
    {
      icon: <Award className="h-6 w-6" strokeWidth="2" />,
      text: "Industry Leading",
      color: "text-purple-600 dark:text-purple-400",
    },
    {
      icon: <Zap className="h-6 w-6" strokeWidth="2" />,
      text: "Lightning Fast",
      color: "text-yellow-600 dark:text-yellow-400",
    },
  ]

  return (
    <div className="min-h-screen bg-yellow-300 dark:bg-gray-900 transition-colors duration-300">
      {!showMainApp ? (
        <div className="flex flex-col items-center text-center px-4 py-8 max-w-7xl mx-auto space-y-20">
          {/* Neo-Brutalism Hero Section */}
          <section className="relative w-full min-h-screen flex items-center justify-center overflow-hidden animate-in fade-in duration-1000">
            {/* Bold Neo-Brutalism Background */}
            <div className="absolute inset-0 bg-yellow-300 dark:bg-gray-900">
              {/* Bold geometric shapes - removed continuous animations */}
              <div className="absolute top-20 left-20 w-32 h-32 bg-red-500 transform rotate-12 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]"></div>
              <div className="absolute top-40 right-32 w-24 h-24 bg-blue-500 rounded-full shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]"></div>
              <div className="absolute bottom-32 left-40 w-40 h-20 bg-green-500 transform -rotate-6 shadow-[10px_10px_0px_0px_rgba(0,0,0,1)]"></div>
              <div className="absolute bottom-20 right-20 w-28 h-28 bg-purple-500 transform rotate-45 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]"></div>
              <div className="absolute top-1/2 left-10 w-16 h-16 bg-pink-500 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]"></div>
              <div className="absolute top-1/3 right-10 w-20 h-20 bg-cyan-500 rounded-full shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]"></div>
            </div>

            <div className="relative z-10 max-w-6xl mx-auto px-6">
              {/* Trust indicators bar - removed initial animation classes */}
              <div className="flex justify-center mb-8">
                <div className="flex flex-wrap items-center justify-center gap-4 bg-white dark:bg-gray-800 rounded-none px-6 py-3 border-4 border-black dark:border-white shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] dark:shadow-[8px_8px_0px_0px_rgba(255,255,255,0.2)]">
                  {trustIndicators.map((indicator, index) => (
                    <div
                      key={index}
                      className="flex items-center gap-2 text-sm font-black text-gray-900 dark:text-white"
                    >
                      <div className={indicator.color}>{indicator.icon}</div>
                      <span>{indicator.text}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Enhanced Logo - removed initial animation classes */}
              <div className="relative mb-12 group">
                <div className="relative bg-white dark:bg-gray-800 rounded-none p-8 border-4 border-black dark:border-white shadow-[12px_12px_0px_0px_rgba(0,0,0,1)] dark:shadow-[12px_12px_0px_0px_rgba(255,255,255,0.2)] group-hover:shadow-[16px_16px_0px_0px_rgba(0,0,0,1)] dark:group-hover:shadow-[16px_16px_0px_0px_rgba(255,255,255,0.3)] transition-all duration-300 group-hover:-translate-y-2">
                  <img src="/images/logo.png" alt="LLM4Me Logo" className="w-64 h-auto mx-auto" />
                </div>
              </div>

              {/* Bold Neo-Brutalism Title - removed initial animation classes and gradient animation */}
              <div className="mb-8">
                <h1
                  className="text-6xl lg:text-8xl font-black mb-6 tracking-tight"
                >
                  <span className="block text-black dark:text-white mb-2 drop-shadow-[4px_4px_0px_rgba(255,255,255,1)] dark:drop-shadow-[4px_4px_0px_rgba(0,0,0,1)]">
                    Find Your Perfect
                  </span>
                  <span className="block bg-gradient-to-r from-red-500 to-purple-500 text-white px-4 py-2 transform -rotate-1 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] border-4 border-black">
                    AI MODEL MATCH
                  </span>
                </h1>

                <div className="flex justify-center mb-6">
                  <Badge className="bg-black text-white border-4 border-white px-6 py-2 text-lg font-black shadow-[6px_6px_0px_0px_rgba(255,255,255,1)] rounded-none">
                    <Sparkles className="mr-2 h-5 w-5" strokeWidth="2" />
                    POWERED BY ADVANCED AI
                  </Badge>
                </div>
              </div>

              {/* Bold Subtitle - removed initial animation classes */}
              <p
                className="text-2xl lg:text-3xl text-black dark:text-white max-w-4xl mx-auto font-black leading-tight mb-6 bg-white dark:bg-gray-800 p-6 border-4 border-black dark:border-white shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] dark:shadow-[8px_8px_0px_0px_rgba(255,255,255,0.2)] transform rotate-1"
              >
                Instantly analyze your hardware compatibility with{" "}
                <span className="bg-red-500 text-white px-2 py-1 border-2 border-black">15,000+ AI models</span> and get
                personalized recommendations
              </p>

              <p
                className="text-xl text-black dark:text-white max-w-3xl mx-auto leading-relaxed mb-12 font-bold"
              >
                Stop guessing if your hardware can run that AI model. Get detailed compatibility reports, performance
                predictions, and optimization tips in seconds.
              </p>

              {/* Bold Stats Section - kept stat animation, removed initial fade/translate */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
                {[
                  {
                    value: staticStats.models,
                    label: "AI Models",
                    suffix: "+",
                    color: "bg-blue-500",
                    borderColor: "border-blue-600",
                  },
                  {
                    value: staticStats.users,
                    label: "Happy Users",
                    suffix: "+",
                    color: "bg-purple-500",
                    borderColor: "border-purple-600",
                  },
                  {
                    value: staticStats.analyses,
                    label: "Analyses Run",
                    suffix: "+",
                    color: "bg-green-500",
                    borderColor: "border-green-600",
                  },
                ].map((stat, index) => (
                  <div key={index} className="text-center group">
                    <div
                      className={`${stat.color} text-white rounded-none p-6 border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] group-hover:shadow-[12px_12px_0px_0px_rgba(0,0,0,1)] transition-all duration-300 group-hover:-translate-y-2 transform ${index === 1 ? "rotate-2" : index === 2 ? "-rotate-1" : "rotate-1"}`}
                    >
                      <div className="text-5xl lg:text-6xl font-black mb-2">
                        {stat.value.toLocaleString()}
                        {stat.suffix}
                      </div>
                      <div className="font-black text-lg">{stat.label}</div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Bold CTA Section - removed initial animation classes */}
              <div
                className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-12"
              >
                <Button
                  onClick={() => setShowMainApp(true)}
                  className="group relative h-16 px-12 text-xl font-black bg-red-500 hover:bg-red-600 border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] hover:shadow-[12px_12px_0px_0px_rgba(0,0,0,1)] transition-all duration-300 transform hover:-translate-y-2 text-white rounded-none"
                >
                  <span className="flex items-center">
                    <Play
                      className="mr-3 h-6 w-6 group-hover:scale-110 transition-transform duration-300"
                      strokeWidth="2"
                    />
                    START FREE ANALYSIS
                    <ArrowRight
                      className="ml-3 h-6 w-6 group-hover:translate-x-1 transition-transform duration-300"
                      strokeWidth="2"
                    />
                  </span>
                </Button>

                <Button
                  variant="outline"
                  onClick={() => {
                    setShowMainApp(true)
                    setActiveTab("updates")
                  }}
                  className="h-16 px-10 text-lg font-black bg-white dark:bg-gray-800 border-4 border-black dark:border-white text-black dark:text-white hover:bg-gray-100 dark:hover:bg-gray-700 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] dark:shadow-[8px_8px_0px_0px_rgba(255,255,255,0.2)] hover:shadow-[12px_12px_0px_0px_rgba(0,0,0,1)] dark:hover:shadow-[12px_12px_0px_0px_rgba(255,255,255,0.3)] transition-all duration-300 transform hover:-translate-y-2 rounded-none"
                >
                  <TrendingUp className="mr-3 h-6 w-6" strokeWidth="2" />
                  VIEW LATEST UPDATES
                </Button>
              </div>

              {/* Social Proof - removed initial animation classes */}
              <div
                className="flex flex-wrap justify-center items-center gap-8 text-sm text-black dark:text-white"
              >
                <div className="flex items-center gap-2 bg-white dark:bg-gray-800 p-3 border-4 border-black dark:border-white shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] dark:shadow-[4px_4px_0px_0px_rgba(255,255,255,0.2)]">
                  <div className="flex -space-x-2">
                    {[1, 2, 3, 4, 5].map((i) => (
                      <div
                        key={i}
                        className="w-8 h-8 rounded-full bg-gradient-to-r from-red-500 to-purple-500 border-2 border-black dark:border-white flex items-center justify-center text-white text-xs font-black"
                      >
                        {i}
                      </div>
                    ))}
                  </div>
                  <span className="font-black">Join thousands of AI enthusiasts</span>
                </div>
                <div className="flex items-center gap-1 bg-white dark:bg-gray-800 p-3 border-4 border-black dark:border-white shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] dark:shadow-[4px_4px_0px_0px_rgba(255,255,255,0.2)]">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" strokeWidth="2" />
                  ))}
                  <span className="ml-2 font-black">4.9/5 rating</span>
                </div>
              </div>
            </div>
          </section>

          {/* Why Choose LLM4Me? Section */}
          <section className="w-full">
            <h2 className="text-5xl font-black text-black dark:text-white mb-12 tracking-tight">
              Why Choose{" "}
              <span className="bg-green-500 text-white px-4 py-2 border-4 border-black transform -rotate-1 inline-block shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]">
                LLM4Me?
              </span>
            </h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {whyChooseUs.map((item, index) => (
                <Card
                  key={index}
                  className={`border-4 border-black dark:border-white shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] dark:shadow-[8px_8px_0px_0px_rgba(255,255,255,0.2)] bg-white dark:bg-gray-800 transition-all duration-300 hover:shadow-[12px_12px_0px_0px_rgba(0,0,0,1)] dark:hover:shadow-[12px_12px_0px_0px_rgba(255,255,255,0.3)] hover:-translate-y-2 rounded-none transform ${index % 2 === 0 ? "rotate-1" : "-rotate-1"} hover:rotate-0`}
                >
                  <CardHeader className="flex flex-col items-center text-center p-6">
                    <div
                      className={`p-4 bg-gradient-to-r ${item.gradient} rounded-none shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] mb-4 border-4 border-black`}
                    >
                      {item.icon}
                    </div>
                    <CardTitle className="text-xl font-black text-black dark:text-white">{item.title}</CardTitle>
                  </CardHeader>
                  <CardContent className="p-6 pt-0 text-black dark:text-white font-bold">
                    {item.description}
                  </CardContent>
                </Card>
              ))}
            </div>
          </section>

          {/* How It Works Section - Dynamic */}
          <section className="w-full">
            <h2 className="text-5xl font-black text-black dark:text-white mb-12 tracking-tight">
              How It{" "}
              <span className="bg-blue-500 text-white px-4 py-2 border-4 border-black transform rotate-1 inline-block shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]">
                Works
              </span>
            </h2>
            <div className="grid md:grid-cols-3 gap-8 mb-8">
              {features.map((feature, index) => (
                <div
                  key={index}
                  onClick={() => setActiveFeatureIndex(index)}
                  className={`cursor-pointer p-4 rounded-none border-4 border-black dark:border-white shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] dark:shadow-[4px_4px_0px_0px_rgba(255,255,255,0.2)] transition-all transform hover:-translate-y-2 hover:shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] dark:hover:shadow-[8px_8px_0px_0px_rgba(255,255,255,0.3)]
              ${
                activeFeatureIndex === index
                  ? `bg-gradient-to-r ${feature.gradient} text-white shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] dark:shadow-[6px_6px_0px_0px_rgba(255,255,255,0.3)]`
                  : "bg-white dark:bg-gray-800 text-black dark:text-white"
              }`}
                >
                  <div className="flex items-center gap-3">
                    <div
                      className={`p-2 rounded-none border-2 border-black dark:border-white ${
                        activeFeatureIndex === index ? "bg-white dark:bg-gray-800" : feature.iconBgColor
                      }`}
                    >
                      {feature.icon}
                    </div>
                    <span className="text-xl font-black">{feature.title}</span>
                  </div>
                </div>
              ))}
            </div>

            <Card className="border-4 border-black dark:border-white shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] dark:shadow-[8px_8px_0px_0px_rgba(255,255,255,0.2)] bg-white dark:bg-gray-800 rounded-none">
              <CardHeader
                className={`bg-gradient-to-r ${features[activeFeatureIndex].gradient} border-b-4 border-black dark:border-white rounded-none`}
              >
                <CardTitle className="flex items-center gap-3 text-white">
                  <div className="p-2 bg-white dark:bg-gray-800 rounded-none border-2 border-black dark:border-white">
                    {features[activeFeatureIndex].icon}
                  </div>
                  <span className="text-xl font-black">{features[activeFeatureIndex].title}</span>
                </CardTitle>
              </CardHeader>
              <CardContent
                key={activeFeatureIndex}
                className="p-6 text-black dark:text-white font-bold animate-in fade-in duration-500"
              >
                {features[activeFeatureIndex].description}
              </CardContent>
            </Card>
          </section>

          {/* What Our Users Say Section */}
          <section className="w-full">
            <h2 className="text-5xl font-black text-black dark:text-white mb-12 tracking-tight">
              What Our{" "}
              <span className="bg-purple-500 text-white px-4 py-2 border-4 border-black transform -rotate-1 inline-block shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]">
                Users Say
              </span>
            </h2>
            <div className="grid md:grid-cols-3 gap-8">
              {testimonials.map((testimonial, index) => (
                <Card
                  key={index}
                  className={`border-4 border-black dark:border-white shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] dark:shadow-[8px_8px_0px_0px_rgba(255,255,255,0.2)] bg-white dark:bg-gray-800 transition-all duration-300 hover:shadow-[12px_12px_0px_0px_rgba(0,0,0,1)] dark:hover:shadow-[12px_12px_0px_0px_rgba(255,255,255,0.3)] hover:-translate-y-2 rounded-none transform ${index === 1 ? "rotate-1" : index === 2 ? "-rotate-1" : "rotate-0"} hover:rotate-0`}
                >
                  <CardContent className="p-6 flex flex-col items-center text-center">
                    <div className="flex items-center gap-1 mb-4">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} className="h-5 w-5 fill-yellow-400 text-yellow-400" strokeWidth="2" />
                      ))}
                    </div>
                    <MessageSquare
                      className="h-12 w-12 text-purple-500 mb-4 border-4 border-purple-500 p-2 bg-white rounded-none shadow-[4px_4px_0px_0px_rgba(147,51,234,1)]"
                      strokeWidth="2"
                    />
                    <p className="text-lg font-bold text-black dark:text-white mb-4 italic">"{testimonial.quote}"</p>
                    <p className="font-black text-black dark:text-white">{testimonial.author}</p>
                    <p className="text-sm text-gray-600 dark:text-gray-400 font-bold">{testimonial.role}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </section>

          {/* Key Features Section */}
          <section className="w-full">
            <h2 className="text-5xl font-black text-black dark:text-white mb-12 tracking-tight">
              Key{" "}
              <span className="bg-orange-500 text-white px-4 py-2 border-4 border-black transform rotate-1 inline-block shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]">
                Features
              </span>
            </h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                {
                  title: "Compatibility Check",
                  icon: Target,
                  color: "bg-red-500",
                  description:
                    "Get a detailed report on how well your hardware can run specific AI models, with scores and insights.",
                },
                {
                  title: "AI Model Finder",
                  icon: Search,
                  color: "bg-blue-500",
                  description:
                    "Discover suitable AI models from Hugging Face based on your specific task requirements.",
                },
                {
                  title: "Model Comparison",
                  icon: Rocket,
                  color: "bg-green-500",
                  description: "Compare multiple AI models side-by-side to make informed decisions for your projects.",
                },
                {
                  title: "Smart Suggestions",
                  icon: Lightbulb,
                  color: "bg-yellow-500",
                  description: "Get ideas and pre-filled task descriptions to kickstart your AI model search.",
                },
              ].map((feature, index) => (
                <Card
                  key={index}
                  className={`border-4 border-black dark:border-white shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] dark:shadow-[8px_8px_0px_0px_rgba(255,255,255,0.2)] bg-white dark:bg-gray-800 transition-all duration-300 hover:shadow-[12px_12px_0px_0px_rgba(0,0,0,1)] dark:hover:shadow-[12px_12px_0px_0px_rgba(255,255,255,0.3)] hover:-translate-y-2 rounded-none transform ${index % 2 === 0 ? "rotate-1" : "-rotate-1"} hover:rotate-0`}
                >
                  <CardHeader className="flex flex-col items-center text-center p-6">
                    <div
                      className={`p-4 ${feature.color} rounded-none shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] mb-4 border-4 border-black`}
                    >
                      <feature.icon className="h-10 w-10 text-white" strokeWidth="2" />
                    </div>
                    <CardTitle className="text-xl font-black text-black dark:text-white">{feature.title}</CardTitle>
                  </CardHeader>
                  <CardContent className="p-6 pt-0 text-black dark:text-white font-bold">
                    {feature.description}
                  </CardContent>
                </Card>
              ))}
            </div>
          </section>

          {/* GitHub Repository Finder Section */}
          <section className="w-full">
            <h2 className="text-5xl font-black text-black dark:text-white mb-12 tracking-tight">
              Find Real-World{" "}
              <span className="bg-gray-700 text-white px-4 py-2 border-4 border-black transform -rotate-1 inline-block shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]">
                Implementations
              </span>
            </h2>
            <Card className="border-4 border-black dark:border-white shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] dark:shadow-[8px_8px_0px_0px_rgba(255,255,255,0.2)] bg-white dark:bg-gray-800 transition-all duration-300 hover:shadow-[12px_12px_0px_0px_rgba(0,0,0,1)] dark:hover:shadow-[12px_12px_0px_0px_rgba(255,255,255,0.3)] hover:-translate-y-2 rounded-none transform rotate-1 hover:rotate-0">
              <CardHeader className="flex flex-col items-center text-center p-6">
                <div className="p-4 bg-gray-700 rounded-none shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] mb-4 border-4 border-black">
                  <Github className="h-10 w-10 text-white" strokeWidth="2" />
                </div>
                <CardTitle className="text-xl font-black text-black dark:text-white">
                  GitHub Repository Finder
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6 pt-0 text-black dark:text-white font-bold">
                Curious how AI models are used in practice? Our GitHub Repository Finder helps you discover open-source
                projects and integrations where your chosen models come to life. See real-world examples and learn from
                the community!
              </CardContent>
            </Card>
          </section>

          {/* FAQ Section */}
          <section className="w-full max-w-4xl">
            <h2 className="text-5xl font-black text-black dark:text-white mb-12 tracking-tight">
              Frequently Asked{" "}
              <span className="bg-red-500 text-white px-4 py-2 border-4 border-black transform rotate-1 inline-block shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]">
                Questions
              </span>
            </h2>
            <Accordion type="single" collapsible className="w-full space-y-4">
              {faqs.map((faq, index) => (
                <Card
                  key={index}
                  className={`border-4 border-black dark:border-white shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] dark:shadow-[4px_4px_0px_0px_rgba(255,255,255,0.2)] bg-white dark:bg-gray-800 transition-all duration-300 hover:shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] dark:hover:shadow-[8px_8px_0px_0px_rgba(255,255,255,0.3)] hover:-translate-y-1 rounded-none transform ${index % 2 === 0 ? "rotate-1" : "-rotate-1"} hover:rotate-0`}
                >
                  <AccordionItem value={`item-${index}`} className="border-none">
                    <AccordionTrigger className="flex items-center justify-between w-full p-6 text-left text-xl font-black text-black dark:text-white hover:no-underline">
                      <span className="flex items-center gap-3">
                        <HelpCircle
                          className="h-6 w-6 text-orange-500 border-2 border-orange-500 rounded-none p-1 bg-white shadow-[2px_2px_0px_0px_rgba(249,115,22,1)]"
                          strokeWidth="2"
                        />
                        {faq.question}
                      </span>
                    </AccordionTrigger>
                    <AccordionContent className="p-6 pt-0 text-lg text-black dark:text-white font-bold">
                      {faq.answer}
                    </AccordionContent>
                  </AccordionItem>
                </Card>
              ))}
            </Accordion>
          </section>
        </div>
      ) : (
        <MainAppContent
          hardwareInput={hardwareInput}
          setHardwareInput={setHardwareInput}
          modelUrl={modelUrl}
          setModelUrl={setModelUrl}
          isAnalyzing={isAnalyzing}
          setIsAnalyzing={setIsAnalyzing}
          hardwareSpecs={hardwareSpecs}
          setHardwareSpecs={setHardwareSpecs}
          modelRequirements={modelRequirements}
          setModelRequirements={setModelRequirements}
          compatibilityReport={compatibilityReport}
          setCompatibilityReport={setCompatibilityReport}
          error={error}
          setError={setError}
          currentStep={currentStep}
          setCurrentStep={setCurrentStep}
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          savedConfigs={savedConfigs}
          setSavedConfigs={setSavedConfigs}
          modelsToCompare={modelsToCompare}
          setModelsToCompare={setModelsToCompare}
          taskDescription={taskDescription}
          setTaskDescription={setTaskDescription}
          recommendations={recommendations}
          setRecommendations={setRecommendations}
        />
      )}
      <footer className="text-center py-8 mt-12 text-black dark:text-white text-sm font-black bg-white dark:bg-gray-800 border-t-4 border-black dark:border-white">
        Made by Aditya with ❤️
      </footer>
    </div>
  )
}
