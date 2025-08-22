"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Download } from "lucide-react"
import { useToast } from "@/hooks/use-toast"
import type { DemoResults } from "@/types/demo"

interface ExportButtonsProps {
  results: DemoResults
}

export function ExportButtons({ results }: ExportButtonsProps) {
  const { toast } = useToast()

  const downloadJSON = () => {
    const dataStr = JSON.stringify(results, null, 2)
    const dataBlob = new Blob([dataStr], { type: "application/json" })
    const url = URL.createObjectURL(dataBlob)
    const link = document.createElement("a")
    link.href = url
    link.download = `bindfoundry-results-${Date.now()}.json`
    link.click()
    URL.revokeObjectURL(url)

    toast({
      title: "JSON downloaded",
      description: "Results exported as JSON file",
    })
  }

  const downloadCSV = () => {
    const headers = [
      "Rank",
      "ID",
      "Pred_Kd_nM",
      "Confidence",
      "Epitope",
      "Developability",
      "Off_Target_Risk",
      "Sequence",
    ]
    const csvContent = [
      headers.join(","),
      ...results.candidates.map((candidate) =>
        [
          candidate.rank,
          candidate.id,
          candidate.predKd_nM,
          candidate.confidence,
          `"${candidate.epitope}"`,
          candidate.developability,
          candidate.offTargetRisk,
          `"${candidate.sequence}"`,
        ].join(","),
      ),
    ].join("\n")

    const dataBlob = new Blob([csvContent], { type: "text/csv" })
    const url = URL.createObjectURL(dataBlob)
    const link = document.createElement("a")
    link.href = url
    link.download = `bindfoundry-results-${Date.now()}.csv`
    link.click()
    URL.revokeObjectURL(url)

    toast({
      title: "CSV downloaded",
      description: "Results exported as CSV file",
    })
  }

  return (
    <Card className="shadow-sm">
      <CardHeader>
        <CardTitle>Export Results</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="flex gap-3">
          <Button onClick={downloadJSON} variant="outline">
            <Download className="h-4 w-4 mr-2" />
            Download JSON
          </Button>
          <Button onClick={downloadCSV} variant="outline">
            <Download className="h-4 w-4 mr-2" />
            Download CSV
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
