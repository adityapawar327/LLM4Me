import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Cpu, HardDrive, MemoryStick, Monitor, CheckCircle } from "lucide-react"
import type { HardwareSpecs } from "../actions/analyze-hardware"

interface HardwareDisplayProps {
  hardware: HardwareSpecs
}

export function HardwareDisplay({ hardware }: HardwareDisplayProps) {
  return (
    <Card className="border-4 border-black dark:border-white shadow-[12px_12px_0px_0px_rgba(0,0,0,1)] dark:shadow-[12px_12px_0px_0px_rgba(255,255,255,0.2)] bg-white dark:bg-gray-800 transition-colors duration-300">
      <CardHeader className="bg-gradient-to-r from-cyan-400 to-blue-400 dark:from-cyan-500 dark:to-blue-500 border-b-4 border-black dark:border-white rounded-t-lg">
        <CardTitle className="flex items-center gap-3 text-2xl font-black text-white">
          <div className="p-2 bg-white dark:bg-gray-800 rounded-xl">
            <CheckCircle className="h-6 w-6 text-cyan-500" />
          </div>
          Detected Hardware Specifications
        </CardTitle>
      </CardHeader>
      <CardContent className="p-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/30 dark:to-blue-800/30 border-4 border-blue-300 dark:border-blue-400 rounded-2xl p-6 shadow-[4px_4px_0px_0px_rgba(59,130,246,1)] dark:shadow-[4px_4px_0px_0px_rgba(96,165,250,0.3)] transition-colors duration-300">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-3 bg-blue-500 rounded-xl">
                <MemoryStick className="h-6 w-6 text-white" />
              </div>
              <span className="font-black text-xl text-blue-900 dark:text-blue-100">RAM</span>
            </div>
            <div className="space-y-2">
              <div className="text-2xl font-black text-blue-800 dark:text-blue-200">{hardware.ram.amount}GB</div>
              <Badge className="bg-blue-200 dark:bg-blue-700 text-blue-800 dark:text-blue-200 border-2 border-blue-400 dark:border-blue-500 font-bold px-3 py-1 rounded-full">
                {hardware.ram.type}
              </Badge>
            </div>
          </div>

          <div className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/30 dark:to-green-800/30 border-4 border-green-300 dark:border-green-400 rounded-2xl p-6 shadow-[4px_4px_0px_0px_rgba(34,197,94,1)] dark:shadow-[4px_4px_0px_0px_rgba(74,222,128,0.3)] transition-colors duration-300">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-3 bg-green-500 rounded-xl">
                <Monitor className="h-6 w-6 text-white" />
              </div>
              <span className="font-black text-xl text-green-900 dark:text-green-100">GPU</span>
            </div>
            <div className="space-y-2">
              <div className="text-lg font-bold text-green-800 dark:text-green-200 break-words">
                {hardware.gpu.model}
              </div>
              <Badge className="bg-green-200 dark:bg-green-700 text-green-800 dark:text-green-200 border-2 border-green-400 dark:border-green-500 font-bold px-3 py-1 rounded-full">
                {hardware.gpu.vram}GB VRAM
              </Badge>
            </div>
          </div>

          <div className="bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900/30 dark:to-purple-800/30 border-4 border-purple-300 dark:border-purple-400 rounded-2xl p-6 shadow-[4px_4px_0px_0px_rgba(168,85,247,1)] dark:shadow-[4px_4px_0px_0px_rgba(196,181,253,0.3)] transition-colors duration-300">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-3 bg-purple-500 rounded-xl">
                <Cpu className="h-6 w-6 text-white" />
              </div>
              <span className="font-black text-xl text-purple-900 dark:text-purple-100">CPU</span>
            </div>
            <div className="space-y-2">
              <div className="text-lg font-bold text-purple-800 dark:text-purple-200 break-words">
                {hardware.cpu.model}
              </div>
              <Badge className="bg-purple-200 dark:bg-purple-700 text-purple-800 dark:text-purple-200 border-2 border-purple-400 dark:border-purple-500 font-bold px-3 py-1 rounded-full">
                {hardware.cpu.cores} cores
              </Badge>
            </div>
          </div>

          <div className="bg-gradient-to-br from-orange-50 to-orange-100 dark:from-orange-900/30 dark:to-orange-800/30 border-4 border-orange-300 dark:border-orange-400 rounded-2xl p-6 shadow-[4px_4px_0px_0px_rgba(249,115,22,1)] dark:shadow-[4px_4px_0px_0px_rgba(251,146,60,0.3)] transition-colors duration-300">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-3 bg-orange-500 rounded-xl">
                <HardDrive className="h-6 w-6 text-white" />
              </div>
              <span className="font-black text-xl text-orange-900 dark:text-orange-100">Storage</span>
            </div>
            <div className="space-y-2">
              <div className="text-2xl font-black text-orange-800 dark:text-orange-200">
                {hardware.storage.available}GB
              </div>
              <Badge className="bg-orange-200 dark:bg-orange-700 text-orange-800 dark:text-orange-200 border-2 border-orange-400 dark:border-orange-500 font-bold px-3 py-1 rounded-full">
                {hardware.storage.type}
              </Badge>
            </div>
          </div>
        </div>

        {hardware.os && (
          <div className="mt-8 pt-6 border-t-4 border-gray-200 dark:border-gray-600">
            <Badge className="bg-gray-800 dark:bg-gray-200 text-white dark:text-gray-800 border-4 border-gray-600 dark:border-gray-400 text-lg font-bold px-6 py-3 shadow-[4px_4px_0px_0px_rgba(75,85,99,1)] dark:shadow-[4px_4px_0px_0px_rgba(156,163,175,0.3)] rounded-full">
              🖥️ {hardware.os}
            </Badge>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
