import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Sparkles, Zap, Download, Palette } from "lucide-react"

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border/40 backdrop-blur-sm sticky top-0 z-50 bg-background/80">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Palette className="h-6 w-6 text-primary" />
            <span className="text-xl font-bold text-foreground">PhotoEdit</span>
          </div>
          <Link href="/editor">
            <Button variant="outline" size="sm">
              Open Editor
            </Button>
          </Link>
        </div>
      </header>

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-20 md:py-32">
        <div className="max-w-4xl mx-auto text-center space-y-8 animate-fade-in-up">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary text-secondary-foreground text-sm font-medium mb-4">
            <Sparkles className="h-4 w-4" />
            <span>Professional Photo Editing Made Simple</span>
          </div>

          <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-balance">
            Edit your photos <span className="text-primary">online</span> with ease
          </h1>

          <p className="text-xl md:text-2xl text-muted-foreground text-balance max-w-2xl mx-auto leading-relaxed">
            Upload, transform, and export stunning images in seconds. No installation required, just pure creative power
            in your browser.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <Link href="/editor">
              <Button
                size="lg"
                className="text-lg px-8 py-6 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
              >
                Start Editing Now
              </Button>
            </Link>
            <Button size="lg" variant="outline" className="text-lg px-8 py-6 bg-transparent">
              View Features
            </Button>
          </div>
        </div>

        {/* Floating Image Preview */}
        <div className="max-w-5xl mx-auto mt-20 animate-float">
          <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-border/50 bg-card">
            <div className="aspect-video bg-gradient-to-br from-primary/20 via-accent/20 to-secondary/20 flex items-center justify-center">
              <div className="text-center space-y-4 p-8">
                <Palette className="h-20 w-20 text-primary mx-auto opacity-50" />
                <p className="text-muted-foreground text-lg">Your creative workspace awaits</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="container mx-auto px-4 py-20 border-t border-border/40">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4 text-balance">
            Everything you need to create amazing photos
          </h2>
          <p className="text-center text-muted-foreground text-lg mb-16 text-balance">
            Powerful editing tools at your fingertips
          </p>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="p-8 space-y-4 hover:shadow-lg transition-all duration-300 hover:scale-105 border-border/50">
              <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center">
                <Zap className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-xl font-semibold text-card-foreground">Lightning Fast</h3>
              <p className="text-muted-foreground leading-relaxed">
                Real-time editing with instant preview. See your changes as you make them with zero lag.
              </p>
            </Card>

            <Card className="p-8 space-y-4 hover:shadow-lg transition-all duration-300 hover:scale-105 border-border/50">
              <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center">
                <Palette className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-xl font-semibold text-card-foreground">Professional Tools</h3>
              <p className="text-muted-foreground leading-relaxed">
                Adjust brightness, contrast, saturation, apply filters, and more with intuitive controls.
              </p>
            </Card>

            <Card className="p-8 space-y-4 hover:shadow-lg transition-all duration-300 hover:scale-105 border-border/50">
              <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center">
                <Download className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-xl font-semibold text-card-foreground">Easy Export</h3>
              <p className="text-muted-foreground leading-relaxed">
                Download your edited photos in high quality with a single click. Your work, your way.
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="container mx-auto px-4 py-20 border-t border-border/40">
        <div className="max-w-4xl mx-auto text-center space-y-8 bg-gradient-to-br from-primary/10 via-accent/10 to-secondary/10 rounded-3xl p-12 md:p-16 border border-border/50">
          <h2 className="text-3xl md:text-5xl font-bold text-balance">Ready to transform your photos?</h2>
          <p className="text-xl text-muted-foreground text-balance">
            Join thousands of creators who trust PhotoEdit for their image editing needs.
          </p>
          <Link href="/editor">
            <Button
              size="lg"
              className="text-lg px-8 py-6 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
            >
              Launch Photo Editor
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border/40 py-8 mt-20">
        <div className="container mx-auto px-4 text-center text-muted-foreground">
          <p>© 2025 PhotoEdit. Built with passion for creators.</p>
        </div>
      </footer>
    </main>
  )
}
