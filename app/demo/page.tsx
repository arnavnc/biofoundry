"use client"

import { useState, useEffect } from "react"
import { useSearchParams } from "next/navigation"
import { Navigation } from "@/components/navigation"
import { DemoInputPanel } from "@/components/demo/demo-input-panel"
import { DemoResultsPanel } from "@/components/demo/demo-results-panel"
import { Toaster } from "@/components/ui/toaster"
import type { DemoConfig, DemoResults } from "@/types/demo"

export default function DemoPage() {
  const searchParams = useSearchParams()

  const [config, setConfig] = useState<DemoConfig>(() => {
    const preset = searchParams.get("preset") as DemoConfig["targetPreset"] | null
    const binder = searchParams.get("binder") as DemoConfig["binderType"] | null
    const ctx = searchParams.get("ctx") as DemoConfig["context"] | null

    return {
      targetPreset: preset && ["TFRC_HUMAN", "TREM2_HUMAN", "Custom"].includes(preset) ? preset : "TFRC_HUMAN",
      targetSequence: "",
      targetStructure: null,
      binderType: binder && ["IgG antibody", "VHH nanobody", "Peptide"].includes(binder) ? binder : "VHH nanobody",
      context: ctx && ["BBB", "Microglia", "Peripheral"].includes(ctx) ? ctx : "BBB",
      candidates: 6,
      constraints: ["Humanized", "Low immunogenicity"],
      riskTolerance: 30,
    }
  })

  const [results, setResults] = useState<DemoResults | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [currentStep, setCurrentStep] = useState(0)

  useEffect(() => {
    const params = new URLSearchParams()
    if (config.targetPreset !== "TFRC_HUMAN") params.set("preset", config.targetPreset)
    if (config.binderType !== "VHH nanobody") params.set("binder", config.binderType)
    if (config.context !== "BBB") params.set("ctx", config.context)

    const newUrl = params.toString() ? `${window.location.pathname}?${params.toString()}` : window.location.pathname
    window.history.replaceState({}, "", newUrl)
  }, [config.targetPreset, config.binderType, config.context])

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl lg:text-4xl font-heading font-bold text-foreground mb-2">BindFoundry Demo</h1>
          <p className="text-muted-foreground">Simulate AI-powered protein binder generation with realistic outputs</p>
        </div>

        <div className="grid lg:grid-cols-5 gap-8">
          {/* Input Panel - Sticky on desktop */}
          <div className="lg:col-span-2">
            <div className="lg:sticky lg:top-24">
              <DemoInputPanel
                config={config}
                setConfig={setConfig}
                onGenerate={() => {
                  setIsLoading(true)
                  setCurrentStep(0)
                  setResults(null)
                }}
                isLoading={isLoading}
              />
            </div>
          </div>

          {/* Results Panel */}
          <div className="lg:col-span-3">
            <DemoResultsPanel
              config={config}
              results={results}
              setResults={setResults}
              isLoading={isLoading}
              setIsLoading={setIsLoading}
              currentStep={currentStep}
              setCurrentStep={setCurrentStep}
            />
          </div>
        </div>

        {/* Disclaimers */}
        <div className="mt-12 p-4 bg-muted/30 rounded-lg border">
          <div className="text-sm text-muted-foreground space-y-1">
            <p>• Demo is synthetic and for illustration only.</p>
            <p>• No wet-lab instructions are provided or implied.</p>
          </div>
        </div>
      </div>

      <Toaster />
    </div>
  )
}
