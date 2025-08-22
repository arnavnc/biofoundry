import { Navigation } from "@/components/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Brain, Shield, Cpu, FlaskConical, ArrowRight } from "lucide-react"
import Link from "next/link"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      {/* Hero Section */}
      <section className="relative py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="space-y-2">
                <div className="flex flex-wrap gap-2">
                  <Badge variant="secondary">Neuro & immune focus</Badge>
                  <Badge variant="secondary">Structure-aware transformers</Badge>
                  <Badge variant="secondary">GPU-scaled discovery</Badge>
                </div>
              </div>

              <div className="space-y-6">
                <h1 className="text-4xl lg:text-6xl font-heading font-bold text-foreground leading-tight">
                  Generate high-affinity binders from any protein target.
                </h1>
                <p className="text-xl text-muted-foreground leading-relaxed">
                  Design antibodies, nanobodies, and peptides conditioned on sequence or structure. First focus: brain
                  and neuroinflammation targets.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <Button asChild size="lg" className="text-lg px-8">
                  <Link href="/demo">
                    Try the demo
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Link>
                </Button>
                <Button variant="outline" size="lg" className="text-lg px-8 bg-transparent" asChild>
                  <Link href="#how">How it works</Link>
                </Button>
              </div>

              <p className="text-sm text-muted-foreground">In-silico demo. No wet-lab instructions.</p>
            </div>

            <div className="lg:pl-8">
              <Card className="shadow-lg">
                <CardHeader>
                  <CardTitle className="text-lg">Sample Output</CardTitle>
                  <CardDescription>TFRC targeting with VHH nanobodies</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="grid grid-cols-6 gap-2 text-xs font-medium text-muted-foreground border-b pb-2">
                      <span>Target</span>
                      <span>Binder</span>
                      <span>Candidate</span>
                      <span>Pred. Kd</span>
                      <span>Epitope</span>
                      <span>Dev.</span>
                    </div>
                    <div className="grid grid-cols-6 gap-2 text-xs">
                      <span>TFRC</span>
                      <span>VHH</span>
                      <span>BF-001</span>
                      <span className="text-primary font-medium">2.8 nM</span>
                      <span>67-85</span>
                      <Badge variant="outline" className="text-xs">
                        High
                      </Badge>
                    </div>
                    <div className="grid grid-cols-6 gap-2 text-xs">
                      <span>TFRC</span>
                      <span>VHH</span>
                      <span>BF-014</span>
                      <span className="text-primary font-medium">6.1 nM</span>
                      <span>142-155</span>
                      <Badge variant="outline" className="text-xs">
                        Med
                      </Badge>
                    </div>
                    <div className="grid grid-cols-6 gap-2 text-xs">
                      <span>TFRC</span>
                      <span>VHH</span>
                      <span>BF-021</span>
                      <span className="text-primary font-medium">9.7 nM</span>
                      <span>212-225</span>
                      <Badge variant="outline" className="text-xs">
                        High
                      </Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 px-4 sm:px-6 lg:px-8 bg-muted/30">
        <div className="max-w-7xl mx-auto">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-3xl lg:text-4xl font-heading font-bold">Advanced AI for Protein Binder Design</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Leverage cutting-edge machine learning to accelerate your drug discovery pipeline
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="shadow-sm">
              <CardHeader>
                <Brain className="h-12 w-12 text-primary mb-4" />
                <CardTitle>Target-conditioned generation</CardTitle>
                <CardDescription>Sequence/structure input with context (e.g., BBB, microglia).</CardDescription>
              </CardHeader>
            </Card>

            <Card className="shadow-sm">
              <CardHeader>
                <Shield className="h-12 w-12 text-primary mb-4" />
                <CardTitle>Developability & safety screens</CardTitle>
                <CardDescription>
                  Surface manufacturable hits early (aggregation, liabilities, risk flags).
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="shadow-sm">
              <CardHeader>
                <Cpu className="h-12 w-12 text-primary mb-4" />
                <CardTitle>GPU-scaled search</CardTitle>
                <CardDescription>
                  Ensembles, sampling, and large retrieval improve recall and precision.
                </CardDescription>
              </CardHeader>
            </Card>
          </div>
        </div>
      </section>

      {/* How it Works Section */}
      <section id="how" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-3xl lg:text-4xl font-heading font-bold">How it works</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Four simple steps to generate high-quality protein binders
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                step: "1",
                title: "Define your target",
                description: "Paste a sequence or upload a structure; choose binder type and context.",
              },
              {
                step: "2",
                title: "Generate & screen",
                description: "Model proposes candidates and runs simulated screens.",
              },
              {
                step: "3",
                title: "Inspect & export",
                description: "Ranked hits with rationale snippets; export JSON/CSV.",
              },
              {
                step: "4",
                title: "Close the loop",
                description: "Upload assay results (stubbed) to personalize future runs.",
              },
            ].map((item) => (
              <div key={item.step} className="text-center space-y-4">
                <div className="w-12 h-12 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-xl font-bold mx-auto">
                  {item.step}
                </div>
                <h3 className="text-xl font-heading font-bold">{item.title}</h3>
                <p className="text-muted-foreground">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-primary text-primary-foreground">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <h2 className="text-3xl lg:text-4xl font-heading font-bold">See the simulated demo</h2>
          <p className="text-xl opacity-90">Walk through TFRC or TREM2 examples with realistic outputs.</p>
          <Button size="lg" variant="secondary" className="text-lg px-8" asChild>
            <Link href="/demo">
              <FlaskConical className="mr-2 h-5 w-5" />
              Open Demo
            </Link>
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer id="contact" className="py-12 px-4 sm:px-6 lg:px-8 bg-muted/30 border-t">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="flex items-center space-x-2">
              <div className="w-6 h-6 bg-gradient-to-br from-primary to-secondary rounded"></div>
              <span className="font-heading text-lg font-bold">BindFoundry</span>
            </div>
            <div className="flex space-x-6">
              <Link href="#" className="text-muted-foreground hover:text-primary transition-colors">
                Privacy
              </Link>
              <Link href="#" className="text-muted-foreground hover:text-primary transition-colors">
                Security
              </Link>
              <Link href="#" className="text-muted-foreground hover:text-primary transition-colors">
                Press
              </Link>
            </div>
          </div>
          <div className="mt-8 pt-8 border-t text-center text-muted-foreground">
            <p>&copy; 2024 BindFoundry</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
