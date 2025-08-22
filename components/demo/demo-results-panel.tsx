"use client"

import { useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { LoadingSteps } from "@/components/demo/loading-steps"
import { ResultsSummary } from "@/components/demo/results-summary"
import { CandidatesList } from "@/components/demo/candidates-list"
import { ExportButtons } from "@/components/demo/export-buttons"
import { ClosingPanel } from "@/components/demo/closing-panel"
import { generateResults } from "@/lib/demo-simulator"
import { useToast } from "@/hooks/use-toast"
import type { DemoConfig, DemoResults } from "@/types/demo"

interface DemoResultsPanelProps {
  config: DemoConfig
  results: DemoResults | null
  setResults: (results: DemoResults | null) => void
  isLoading: boolean
  setIsLoading: (loading: boolean) => void
  currentStep: number
  setCurrentStep: (step: number) => void
}

const loadingSteps = [
  { name: "Validating input", duration: 400 },
  { name: "Embedding target", duration: 600 },
  { name: "Generating candidates", duration: 900 },
  { name: "Screening developability", duration: 900 },
  { name: "Calibrating uncertainty", duration: 500 },
]

export function DemoResultsPanel({
  config,
  results,
  setResults,
  isLoading,
  setIsLoading,
  currentStep,
  setCurrentStep,
}: DemoResultsPanelProps) {
  const { toast } = useToast()

  useEffect(() => {
    if (!isLoading) return

    const runSimulation = async () => {
      try {
        // Run through loading steps
        for (let i = 0; i < loadingSteps.length; i++) {
          setCurrentStep(i)
          await new Promise((resolve) => setTimeout(resolve, loadingSteps[i].duration))
        }

        // Generate results
        const simulatedResults = generateResults(config)
        setResults(simulatedResults)
        setIsLoading(false)
        setCurrentStep(0)

        toast({
          title: "Generation complete",
          description: `Generated ${simulatedResults.candidates.length} candidates in ${simulatedResults.runTime}`,
        })
      } catch (error) {
        setIsLoading(false)
        setCurrentStep(0)
        toast({
          title: "Generation failed",
          description: error instanceof Error ? error.message : "An unexpected error occurred",
          variant: "destructive",
        })
      }
    }

    runSimulation()
  }, [isLoading, config, setResults, setIsLoading, setCurrentStep, toast])

  if (isLoading) {
    return (
      <div className="space-y-6">
        <LoadingSteps steps={loadingSteps} currentStep={currentStep} />
        <div className="grid gap-4">
          {[...Array(3)].map((_, i) => (
            <Card key={i} className="animate-pulse">
              <CardContent className="p-6">
                <div className="space-y-3">
                  <div className="h-4 bg-muted rounded w-3/4"></div>
                  <div className="h-3 bg-muted rounded w-1/2"></div>
                  <div className="h-3 bg-muted rounded w-2/3"></div>
                  <div className="h-3 bg-muted rounded w-1/3"></div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    )
  }

  if (!results) {
    return (
      <Card className="shadow-sm">
        <CardHeader>
          <CardTitle>Results</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-center py-12 text-muted-foreground">
            <p>Configure your run and click Generate to see results</p>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <div className="space-y-6">
      <ResultsSummary results={results} />
      <CandidatesList candidates={results.candidates} />
      <ExportButtons results={results} />
      <ClosingPanel />
    </div>
  )
}
