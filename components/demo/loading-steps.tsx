import { Card, CardContent } from "@/components/ui/card"
import { CheckCircle, Circle, Loader2 } from "lucide-react"
import type { LoadingStep } from "@/types/demo"

interface LoadingStepsProps {
  steps: LoadingStep[]
  currentStep: number
}

export function LoadingSteps({ steps, currentStep }: LoadingStepsProps) {
  return (
    <Card className="shadow-sm">
      <CardContent className="p-6">
        <div className="space-y-4">
          {steps.map((step, index) => (
            <div key={step.name} className="flex items-center space-x-3">
              {index < currentStep ? (
                <CheckCircle className="h-5 w-5 text-primary" />
              ) : index === currentStep ? (
                <Loader2 className="h-5 w-5 text-primary animate-spin" />
              ) : (
                <Circle className="h-5 w-5 text-muted-foreground" />
              )}
              <span className={index <= currentStep ? "text-foreground font-medium" : "text-muted-foreground"}>
                {step.name}
              </span>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
