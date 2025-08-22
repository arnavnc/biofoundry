"use client"

import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Copy, Dna, Target, FlaskConical, Activity, Thermometer, Droplets, Shield, Zap } from "lucide-react"
import { useToast } from "@/hooks/use-toast"
import type { Candidate } from "@/types/demo"

interface CandidateDetailsDrawerProps {
  candidate: Candidate | null
  open: boolean
  onClose: () => void
}

export function CandidateDetailsDrawer({ candidate, open, onClose }: CandidateDetailsDrawerProps) {
  const { toast } = useToast()

  if (!candidate) return null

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

  const copySequence = () => {
    navigator.clipboard.writeText(candidate.sequence)
    toast({
      title: "Copied sequence",
      description: "Sequence copied to clipboard",
    })
  }

  return (
    <Sheet open={open} onOpenChange={onClose}>
      <SheetContent className="w-full sm:max-w-4xl overflow-y-auto px-10">
        <SheetHeader className="border-b pb-4">
          <SheetTitle className="flex items-center gap-2">
            <Dna className="h-5 w-5 text-primary" />
            {candidate.id} Details
          </SheetTitle>
        </SheetHeader>

        <Tabs defaultValue="overview" className="mt-6">
          <TabsList className="grid w-full grid-cols-4 mb-6">
            <TabsTrigger value="overview" className="flex items-center gap-2">
              <Activity className="h-4 w-4" />
              Overview
            </TabsTrigger>
            <TabsTrigger value="epitope" className="flex items-center gap-2">
              <Target className="h-4 w-4" />
              Epitope
            </TabsTrigger>
            <TabsTrigger value="developability" className="flex items-center gap-2">
              <FlaskConical className="h-4 w-4" />
              Developability
            </TabsTrigger>
            <TabsTrigger value="rationale" className="flex items-center gap-2">
              <Zap className="h-4 w-4" />
              Rationale
            </TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Sequence Card */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-lg">
                    <Dna className="h-5 w-5 text-primary" />
                    Sequence
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="bg-muted/50 p-4 rounded-lg font-mono text-sm break-all border">
                    {candidate.sequence}
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="text-sm text-muted-foreground">
                      Length: {candidate.sequence_length} AA
                    </div>
                    <Button variant="outline" size="sm" onClick={copySequence}>
                      <Copy className="h-4 w-4 mr-2" />
                      Copy
                    </Button>
                  </div>
                </CardContent>
              </Card>

              {/* Key Metrics Card */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-lg">
                    <Activity className="h-5 w-5 text-primary" />
                    Key Metrics
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="text-center p-3 bg-primary/5 rounded-lg">
                      <div className="text-2xl font-bold text-primary">{candidate.predKd_nM}</div>
                      <div className="text-sm text-muted-foreground">Predicted Kd (nM)</div>
                    </div>
                    <div className="text-center p-3 bg-primary/5 rounded-lg">
                      <div className="text-2xl font-bold">{candidate.confidence}</div>
                      <div className="text-sm text-muted-foreground">Confidence</div>
                    </div>
                  </div>
                  
                  {/* Kinetics */}
                  <div className="space-y-2">
                    <h5 className="font-medium text-sm">Binding Kinetics</h5>
                    <div className="grid grid-cols-2 gap-3 text-sm">
                      <div>
                        <span className="text-muted-foreground">k<sub>on</sub>:</span>
                        <span className="ml-1 font-mono">{(candidate.kinetics.kon_Minv_s / 1e5).toFixed(1)}×10⁵ M⁻¹s⁻¹</span>
                      </div>
                      <div>
                        <span className="text-muted-foreground">k<sub>off</sub>:</span>
                        <span className="ml-1 font-mono">{(candidate.kinetics.koff_s * 1e3).toFixed(1)}×10⁻³ s⁻¹</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Additional Info */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-lg">
                  <Shield className="h-5 w-5 text-primary" />
                  Additional Information
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div>
                    <div className="text-sm text-muted-foreground">Isotype</div>
                    <div className="font-medium">{candidate.isotype}</div>
                  </div>
                  <div>
                    <div className="text-sm text-muted-foreground">Epitope Bin</div>
                    <div className="font-medium">{candidate.epitope_bin}</div>
                  </div>
                  <div>
                    <div className="text-sm text-muted-foreground">Rank</div>
                    <div className="font-medium">#{candidate.rank}</div>
                  </div>
                  <div>
                    <div className="text-sm text-muted-foreground">FcRn Ratio</div>
                    <div className="font-medium">{candidate.pk_surrogates.fcrn_ratio_pH6_over_pH7.toFixed(1)}</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="epitope" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Epitope Info Card */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-lg">
                    <Target className="h-5 w-5 text-primary" />
                    Epitope Information
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-3">
                    <div>
                      <div className="text-sm text-muted-foreground">Epitope Region</div>
                      <div className="text-lg font-medium">{candidate.epitope}</div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <div className="text-sm text-muted-foreground">Start Position</div>
                        <div className="font-medium">{candidate.epitopeStart}</div>
                      </div>
                      <div>
                        <div className="text-sm text-muted-foreground">End Position</div>
                        <div className="font-medium">{candidate.epitopeEnd}</div>
                      </div>
                    </div>
                    <div>
                      <div className="text-sm text-muted-foreground">Epitope Bin</div>
                      <div className="font-medium">{candidate.epitope_bin}</div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Epitope Map Card */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-lg">
                    <Target className="h-5 w-5 text-primary" />
                    Epitope Map
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="relative">
                    <div className="w-full h-12 bg-muted rounded-lg border-2 border-border relative overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-primary/20 to-primary rounded absolute"
                        style={{ 
                          width: `${((candidate.epitopeEnd - candidate.epitopeStart) / 300) * 100}%`, 
                          left: `${(candidate.epitopeStart / 300) * 100}%` 
                        }}
                      ></div>
                      <div
                        className="h-full bg-primary/60 rounded absolute"
                        style={{ 
                          width: `${((candidate.epitopeEnd - candidate.epitopeStart) / 300) * 100}%`, 
                          left: `${(candidate.epitopeStart / 300) * 100}%` 
                        }}
                      ></div>
                    </div>
                    <div className="flex justify-between text-xs text-muted-foreground mt-2">
                      <span>1</span>
                      <span className="font-medium">Target Length: ~300 AA</span>
                      <span>300</span>
                    </div>
                  </div>
                  <div className="text-sm text-muted-foreground">
                    Highlighted region shows predicted epitope binding site (positions {candidate.epitopeStart}-{candidate.epitopeEnd})
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Cross-reactivity Card */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-lg">
                  <Shield className="h-5 w-5 text-primary" />
                  Species Cross-reactivity
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-3 gap-4">
                  {Object.entries(candidate.pk_surrogates.species_cross_reactivity).map(([species, reactivity]) => (
                    <div key={species} className="text-center p-3 bg-muted/50 rounded-lg">
                      <div className="text-sm text-muted-foreground capitalize">{species}</div>
                      <div className={`font-medium ${reactivity === 'Y' ? 'text-green-600' : 'text-red-600'}`}>
                        {reactivity === 'Y' ? 'Reactive' : 'Non-reactive'}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="developability" className="space-y-6">
            {/* Risk Assessment Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-lg">
                    <Shield className="h-5 w-5 text-primary" />
                    Risk Assessment
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="text-center p-3 bg-muted/50 rounded-lg">
                      <div className="text-sm text-muted-foreground mb-1">Developability</div>
                      <Badge
                        className={
                          getDevelopabilityRisk(candidate) === "High"
                            ? "bg-green-100 text-green-800"
                            : getDevelopabilityRisk(candidate) === "Medium"
                              ? "bg-yellow-100 text-yellow-800"
                              : "bg-red-100 text-red-800"
                        }
                      >
                        {getDevelopabilityRisk(candidate)}
                      </Badge>
                    </div>
                    <div className="text-center p-3 bg-muted/50 rounded-lg">
                      <div className="text-sm text-muted-foreground mb-1">Off-target</div>
                      <Badge
                        className={
                          getOffTargetRisk(candidate) === "Low"
                            ? "bg-green-100 text-green-800"
                            : getOffTargetRisk(candidate) === "Medium"
                              ? "bg-yellow-100 text-yellow-800"
                              : "bg-red-100 text-red-800"
                        }
                      >
                        {getOffTargetRisk(candidate)}
                      </Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-lg">
                    <Thermometer className="h-5 w-5 text-primary" />
                    Stability Metrics
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Thermal Stability</span>
                      <span className="font-medium">{candidate.developability.dsc_tm_c}°C</span>
                    </div>
                    <Progress value={(candidate.developability.dsc_tm_c / 100) * 100} className="h-2" />
                    
                    <div className="flex justify-between items-center">
                      <span className="text-sm">HIC Retention</span>
                      <span className="font-medium">{candidate.developability.hic_rt_min} min</span>
                    </div>
                    <Progress value={(candidate.developability.hic_rt_min / 15) * 100} className="h-2" />
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Detailed Metrics Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-base">
                    <Droplets className="h-4 w-4 text-primary" />
                    Physical Properties
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">Isoelectric Point</span>
                    <span className="font-medium">{candidate.developability.pI}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">Solubility</span>
                    <Badge variant="outline" className="text-xs">
                      {candidate.developability.solubility}
                    </Badge>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">Viscosity Risk</span>
                    <Badge variant="outline" className="text-xs">
                      {candidate.developability.viscosity_risk_100mgml}
                    </Badge>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-base">
                    <Shield className="h-4 w-4 text-primary" />
                    Safety Profile
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">Aggregation Risk</span>
                    <Badge variant="outline" className="text-xs">
                      {candidate.developability.agg_risk}
                    </Badge>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">PTM Liabilities</span>
                    <span className="font-medium">
                      {(() => {
                        const ptmCounts = candidate.developability.ptm_liabilities_counts
                        if (typeof ptmCounts === "object" && ptmCounts !== null) {
                          const total = Object.values(ptmCounts).reduce((a: any, b: any) => Number(a) + Number(b), 0)
                          return `${total} sites`
                        } else {
                          return `${ptmCounts} sites`
                        }
                      })()}
                    </span>
                  </div>
                  <div className="text-xs text-muted-foreground">
                    NXS_T: {candidate.developability.ptm_liabilities_counts.NXS_T} | 
                    NG: {candidate.developability.ptm_liabilities_counts.NG} | 
                    DG: {candidate.developability.ptm_liabilities_counts.DG}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-base">
                    <Activity className="h-4 w-4 text-primary" />
                    PK Surrogates
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">FcRn Ratio</span>
                    <span className="font-medium">{candidate.pk_surrogates.fcrn_ratio_pH6_over_pH7.toFixed(1)}</span>
                  </div>
                  <div className="space-y-2">
                    <div className="text-sm text-muted-foreground">Off-target Panel</div>
                    <div className="grid grid-cols-3 gap-1 text-xs">
                      {Object.entries(candidate.pk_surrogates.off_target_panel).map(([target, risk]) => (
                        <div key={target} className="text-center">
                          <div className="text-muted-foreground capitalize">{target}</div>
                          <Badge variant="outline" className="text-xs">
                            {risk}
                          </Badge>
                        </div>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="rationale" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-lg">
                  <Zap className="h-5 w-5 text-primary" />
                  Why this candidate ranks well
                </CardTitle>
              </CardHeader>
              <CardContent>
                {candidate.rationale && candidate.rationale.length > 0 ? (
                  <div className="space-y-4">
                    {candidate.rationale.map((point, index) => (
                      <div key={index} className="flex items-start gap-3 p-3 bg-muted/30 rounded-lg">
                        <div className="w-6 h-6 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0">
                          {index + 1}
                        </div>
                        <div className="flex-1">
                          <p className="text-sm leading-relaxed">{point}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-muted-foreground">No rationale available for this candidate.</p>
                )}
              </CardContent>
            </Card>

            {/* Additional Scientific Context */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-lg">
                  <Activity className="h-5 w-5 text-primary" />
                  Scientific Context
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="p-3 bg-primary/5 rounded-lg">
                    <div className="text-sm font-medium mb-1">Binding Affinity</div>
                    <div className="text-xs text-muted-foreground">
                      K<sub>d</sub> of {candidate.predKd_nM} nM indicates {candidate.predKd_nM < 10 ? 'very strong' : candidate.predKd_nM < 100 ? 'strong' : 'moderate'} binding affinity
                    </div>
                  </div>
                  <div className="p-3 bg-primary/5 rounded-lg">
                    <div className="text-sm font-medium mb-1">Thermal Stability</div>
                    <div className="text-xs text-muted-foreground">
                      T<sub>m</sub> of {candidate.developability.dsc_tm_c}°C suggests {candidate.developability.dsc_tm_c > 70 ? 'excellent' : candidate.developability.dsc_tm_c > 60 ? 'good' : 'moderate'} thermal stability
                    </div>
                  </div>
                  <div className="p-3 bg-primary/5 rounded-lg">
                    <div className="text-sm font-medium mb-1">Isoelectric Point</div>
                    <div className="text-xs text-muted-foreground">
                      pI of {candidate.developability.pI} indicates {candidate.developability.pI > 8 ? 'basic' : candidate.developability.pI < 6 ? 'acidic' : 'neutral'} charge at physiological pH
                    </div>
                  </div>
                  <div className="p-3 bg-primary/5 rounded-lg">
                    <div className="text-sm font-medium mb-1">FcRn Binding</div>
                    <div className="text-xs text-muted-foreground">
                      FcRn ratio of {candidate.pk_surrogates.fcrn_ratio_pH6_over_pH7.toFixed(1)} suggests {candidate.pk_surrogates.fcrn_ratio_pH6_over_pH7 > 5 ? 'excellent' : candidate.pk_surrogates.fcrn_ratio_pH6_over_pH7 > 2 ? 'good' : 'moderate'} half-life extension potential
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </SheetContent>
    </Sheet>
  )
}
