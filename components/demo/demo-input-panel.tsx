"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { Slider } from "@/components/ui/slider"
import { Checkbox } from "@/components/ui/checkbox"
import { Input } from "@/components/ui/input"
import { RotateCcw, Play, AlertCircle } from "lucide-react"
import { useToast } from "@/hooks/use-toast"
import type { DemoConfig } from "@/types/demo"

interface DemoInputPanelProps {
  config: DemoConfig
  setConfig: (config: DemoConfig) => void
  onGenerate: () => void
  isLoading: boolean
}

export function DemoInputPanel({ config, setConfig, onGenerate, isLoading }: DemoInputPanelProps) {
  const { toast } = useToast()
  const constraintOptions = ["Humanized", "Low immunogenicity", "No glycosylation motifs", "High solubility"]

  const handleReset = () => {
    setConfig({
      targetPreset: "TFRC_HUMAN",
      targetSequence: "",
      targetStructure: null,
      binderType: "VHH nanobody",
      context: "BBB",
      candidates: 6,
      constraints: ["Humanized", "Low immunogenicity"],
      riskTolerance: 30,
    })
    toast({
      title: "Configuration reset",
      description: "All settings have been reset to defaults",
    })
  }

  const handleGenerate = () => {
    if (config.targetPreset === "Custom" && !config.targetSequence.trim()) {
      toast({
        title: "Missing sequence",
        description: "Please provide a target sequence for custom targets",
        variant: "destructive",
      })
      return
    }

    if (config.targetStructure && config.targetStructure.size > 10 * 1024 * 1024) {
      toast({
        title: "File too large",
        description: "Structure file is too large for the demo",
        variant: "destructive",
      })
      return
    }

    onGenerate()
  }

  return (
    <Card className="shadow-lg">
      <CardHeader>
        <CardTitle>Configure run</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Target Preset */}
        <div className="space-y-2">
          <Label htmlFor="targetPreset">Target preset</Label>
          <Select
            value={config.targetPreset}
            onValueChange={(value: DemoConfig["targetPreset"]) => setConfig({ ...config, targetPreset: value })}
          >
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="TFRC_HUMAN">TFRC_HUMAN</SelectItem>
              <SelectItem value="TREM2_HUMAN">TREM2_HUMAN</SelectItem>
              <SelectItem value="Custom">Custom</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Custom Sequence Input */}
        {config.targetPreset === "Custom" && (
          <div className="space-y-2">
            <Label htmlFor="targetSequence">Target sequence (FASTA)</Label>
            <Textarea
              id="targetSequence"
              placeholder=">HEADER&#10;MSEQNNTEMTFQIQRIY..."
              value={config.targetSequence}
              onChange={(e) => setConfig({ ...config, targetSequence: e.target.value })}
              rows={4}
              className={!config.targetSequence.trim() ? "border-destructive" : ""}
            />
            {!config.targetSequence.trim() && (
              <div className="flex items-center gap-2 text-sm text-destructive">
                <AlertCircle className="h-4 w-4" />
                <span>Sequence is required for custom targets</span>
              </div>
            )}
          </div>
        )}

        {/* Structure File */}
        <div className="space-y-2">
          <Label htmlFor="targetStructure">Structure file (PDB/mmCIF) - Optional</Label>
          <Input
            id="targetStructure"
            type="file"
            accept=".pdb,.cif"
            onChange={(e) => setConfig({ ...config, targetStructure: e.target.files?.[0] || null })}
          />
          {config.targetStructure && (
            <p className="text-xs text-muted-foreground">
              Selected: {config.targetStructure.name} ({(config.targetStructure.size / 1024).toFixed(1)} KB)
            </p>
          )}
        </div>

        {/* Binder Type */}
        <div className="space-y-2">
          <Label htmlFor="binderType">Binder type</Label>
          <Select
            value={config.binderType}
            onValueChange={(value: DemoConfig["binderType"]) => setConfig({ ...config, binderType: value })}
          >
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="IgG antibody">IgG antibody</SelectItem>
              <SelectItem value="VHH nanobody">VHH nanobody</SelectItem>
              <SelectItem value="Peptide">Peptide</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Context */}
        <div className="space-y-2">
          <Label htmlFor="context">Tissue/context</Label>
          <Select
            value={config.context}
            onValueChange={(value: DemoConfig["context"]) => setConfig({ ...config, context: value })}
          >
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="BBB">BBB</SelectItem>
              <SelectItem value="Microglia">Microglia</SelectItem>
              <SelectItem value="Peripheral">Peripheral</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Number of Candidates */}
        <div className="space-y-3">
          <Label htmlFor="candidates">Number of candidates: {config.candidates}</Label>
          <Slider
            id="candidates"
            min={3}
            max={20}
            step={1}
            value={[config.candidates]}
            onValueChange={([value]) => setConfig({ ...config, candidates: value })}
            className="w-full"
          />
        </div>

        {/* Constraints */}
        <div className="space-y-3">
          <Label>Constraints</Label>
          <div className="space-y-2">
            {constraintOptions.map((constraint) => (
              <div key={constraint} className="flex items-center space-x-2">
                <Checkbox
                  id={constraint}
                  checked={config.constraints.includes(constraint)}
                  onCheckedChange={(checked) => {
                    if (checked) {
                      setConfig({
                        ...config,
                        constraints: [...config.constraints, constraint],
                      })
                    } else {
                      setConfig({
                        ...config,
                        constraints: config.constraints.filter((c) => c !== constraint),
                      })
                    }
                  }}
                />
                <Label htmlFor={constraint} className="text-sm font-normal cursor-pointer">
                  {constraint}
                </Label>
              </div>
            ))}
          </div>
        </div>

        {/* Risk Tolerance */}
        <div className="space-y-3">
          <div className="flex justify-between">
            <Label htmlFor="riskTolerance">Risk tolerance</Label>
            <span className="text-sm text-muted-foreground">{config.riskTolerance}%</span>
          </div>
          <Slider
            id="riskTolerance"
            min={0}
            max={100}
            step={5}
            value={[config.riskTolerance]}
            onValueChange={([value]) => setConfig({ ...config, riskTolerance: value })}
            className="w-full"
          />
          <p className="text-xs text-muted-foreground">Lower = stricter screening</p>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-3 pt-4">
          <Button onClick={handleGenerate} disabled={isLoading} className="flex-1">
            <Play className="mr-2 h-4 w-4" />
            {isLoading ? "Generating..." : "Generate"}
          </Button>
          <Button variant="outline" onClick={handleReset} disabled={isLoading} title="Reset to defaults">
            <RotateCcw className="h-4 w-4" />
          </Button>
        </div>

        <p className="text-xs text-muted-foreground">
          Simulated inference. Outputs are synthetic but consistent for the same settings.
        </p>
      </CardContent>
    </Card>
  )
}
