import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import type { DemoResults } from "@/types/demo"

interface ResultsSummaryProps {
  results: DemoResults
}

export function ResultsSummary({ results }: ResultsSummaryProps) {
  return (
    <Card className="shadow-sm">
      <CardHeader>
        <CardTitle>Run Summary</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="flex flex-wrap gap-2 mb-4">
          <Badge variant="outline" className="px-3 py-1">
            Target: {results.target}
          </Badge>
          <Badge variant="outline" className="px-3 py-1">
            Binder: {results.binderType}
          </Badge>
          <Badge variant="outline" className="px-3 py-1">
            Context: {results.context}
          </Badge>
          <Badge variant="outline" className="px-3 py-1">
            Candidates: {results.candidatesGenerated}
          </Badge>
          <Badge variant="outline" className="px-3 py-1">
            Runtime: {results.runTime}
          </Badge>
        </div>

        {results.badges.length > 0 && (
          <div className="space-y-2">
            <div className="text-sm text-muted-foreground">Applied constraints:</div>
            <div className="flex flex-wrap gap-2">
              {results.badges.map((badge) => (
                <Badge key={badge} variant="secondary">
                  {badge}
                </Badge>
              ))}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
