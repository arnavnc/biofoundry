"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { CandidateDetailsDrawer } from "@/components/demo/candidate-details-drawer"
import { Copy, Grid, List, HelpCircle } from "lucide-react"
import { useToast } from "@/hooks/use-toast"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"
import { BIOLOGY_TOOLTIPS } from "@/types/demo"
import type { Candidate } from "@/types/demo"

interface CandidatesListProps {
  candidates: Candidate[]
}

export function CandidatesList({ candidates }: CandidatesListProps) {
  const [viewMode, setViewMode] = useState<"cards" | "table">("cards")
  const [selectedCandidate, setSelectedCandidate] = useState<Candidate | null>(null)
  const { toast } = useToast()

  const copySequence = (sequence: string) => {
    navigator.clipboard.writeText(sequence)
    toast({
      title: "Copied sequence",
      description: "Sequence copied to clipboard",
    })
  }

  const getRiskColor = (risk: string) => {
    switch (risk?.toLowerCase()) {
      case "low":
        return "text-green-600 bg-green-50"
      case "medium":
      case "med":
        return "text-amber-600 bg-amber-50"
      case "high":
        return "text-gray-600 bg-gray-50"
      default:
        return "text-gray-600 bg-gray-50"
    }
  }

  const getDevelopabilityRisk = (candidate: Candidate): string => {
    return candidate.developabilityRisk || candidate.developability?.agg_risk || "Medium"
  }

  const getOffTargetRisk = (candidate: Candidate): string => {
    if (candidate.offTargetRisk) return candidate.offTargetRisk
    const panel = candidate.pk_surrogates?.off_target_panel
    if (!panel) return "Low"
    const risks = Object.values(panel)
    if (risks.includes("High")) return "High"
    if (risks.includes("Medium")) return "Medium"
    return "Low"
  }

  return (
    <TooltipProvider>
      <Card className="shadow-sm">
        <CardHeader>
          <div className="flex justify-between items-center">
            <CardTitle>Ranked Candidates</CardTitle>
            <div className="flex gap-2">
              <Button
                variant={viewMode === "cards" ? "default" : "outline"}
                size="sm"
                onClick={() => setViewMode("cards")}
              >
                <Grid className="h-4 w-4" />
              </Button>
              <Button
                variant={viewMode === "table" ? "default" : "outline"}
                size="sm"
                onClick={() => setViewMode("table")}
              >
                <List className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          {viewMode === "cards" ? (
            <div className="space-y-4">
              {candidates.map((candidate) => (
                <Card key={candidate.id} className="border">
                  <CardContent className="p-4">
                    <div className="flex justify-between items-start mb-3">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-sm font-bold">
                          {candidate.rank}
                        </div>
                        <div>
                          <div className="font-medium">{candidate.id}</div>
                          <div className="text-sm text-muted-foreground flex items-center gap-1">
                            <Tooltip>
                              <TooltipTrigger asChild>
                                <span className="flex items-center gap-1 cursor-help">
                                  Pred. Kd: <span className="font-medium text-primary">{candidate.predKd_nM} nM</span>
                                  <HelpCircle className="h-3 w-3" />
                                </span>
                              </TooltipTrigger>
                              <TooltipContent>
                                <p>{BIOLOGY_TOOLTIPS["Pred. Kd"]}</p>
                              </TooltipContent>
                            </Tooltip>
                          </div>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <Button variant="outline" size="sm" onClick={() => setSelectedCandidate(candidate)}>
                          Details
                        </Button>
                        <Button variant="outline" size="sm" onClick={() => copySequence(candidate.sequence)}>
                          <Copy className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                      <div>
                        <div className="text-muted-foreground">Confidence (0–1)</div>
                        <div className="font-medium">{candidate.confidence}</div>
                      </div>
                      <div>
                        <div className="text-muted-foreground">Epitope region</div>
                        <div className="font-medium">{candidate.epitope}</div>
                      </div>
                      <div>
                        <div className="text-muted-foreground">Developability</div>
                        <Badge className={getRiskColor(getDevelopabilityRisk(candidate))}>
                          {getDevelopabilityRisk(candidate)}
                        </Badge>
                      </div>
                      <div>
                        <div className="text-muted-foreground">Off-target risk</div>
                        <Badge className={getRiskColor(getOffTargetRisk(candidate))}>
                          {getOffTargetRisk(candidate)}
                        </Badge>
                      </div>
                    </div>

                    {candidate.flags && candidate.flags.length > 0 && (
                      <div className="mt-3 flex flex-wrap gap-1">
                        {candidate.flags.map((flag) => (
                          <Badge key={flag} variant="outline" className="text-xs">
                            {flag}
                          </Badge>
                        ))}
                      </div>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Rank</TableHead>
                    <TableHead>ID</TableHead>
                    <TableHead className="flex items-center gap-1">
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <span className="flex items-center gap-1 cursor-help">
                            Pred. Kd (nM)
                            <HelpCircle className="h-3 w-3" />
                          </span>
                        </TooltipTrigger>
                        <TooltipContent>
                          <p>{BIOLOGY_TOOLTIPS["Pred. Kd"]}</p>
                        </TooltipContent>
                      </Tooltip>
                    </TableHead>
                    <TableHead>Confidence (0–1)</TableHead>
                    <TableHead>Epitope region</TableHead>
                    <TableHead>Developability</TableHead>
                    <TableHead>Off-target risk</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {candidates.map((candidate) => (
                    <TableRow key={candidate.id}>
                      <TableCell className="font-medium">{candidate.rank}</TableCell>
                      <TableCell>{candidate.id}</TableCell>
                      <TableCell className="text-primary font-medium">{candidate.predKd_nM}</TableCell>
                      <TableCell>{candidate.confidence}</TableCell>
                      <TableCell>{candidate.epitope}</TableCell>
                      <TableCell>
                        <Badge className={getRiskColor(getDevelopabilityRisk(candidate))}>
                          {getDevelopabilityRisk(candidate)}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <Badge className={getRiskColor(getOffTargetRisk(candidate))}>
                          {getOffTargetRisk(candidate)}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <div className="flex gap-2">
                          <Button variant="outline" size="sm" onClick={() => setSelectedCandidate(candidate)}>
                            Details
                          </Button>
                          <Button variant="outline" size="sm" onClick={() => copySequence(candidate.sequence)}>
                            <Copy className="h-4 w-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          )}
        </CardContent>
      </Card>

      <CandidateDetailsDrawer
        candidate={selectedCandidate}
        open={!!selectedCandidate}
        onClose={() => setSelectedCandidate(null)}
      />
    </TooltipProvider>
  )
}
