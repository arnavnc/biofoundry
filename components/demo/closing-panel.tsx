import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { Upload } from "lucide-react"

export function ClosingPanel() {
  return (
    <Card className="shadow-sm">
      <CardHeader>
        <CardTitle>Close the loop</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-muted-foreground mb-4">Upload assay results to personalize future runs (stub).</p>
        <div className="space-y-3">
          <Label htmlFor="assayResults">Assay results file</Label>
          <div className="flex gap-3">
            <Input id="assayResults" type="file" accept=".csv,.json" disabled className="flex-1" />
            <Button disabled variant="outline">
              <Upload className="h-4 w-4 mr-2" />
              Upload
            </Button>
          </div>
          <p className="text-xs text-muted-foreground">Coming soon</p>
        </div>
      </CardContent>
    </Card>
  )
}
