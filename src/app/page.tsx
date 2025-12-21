import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  ArrowRight,
  Link2,
  BarChart3,
  Lock,
  QrCode,
  Globe,
  Zap,
} from "lucide-react";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 border-b border-border/40 bg-background/80 backdrop-blur-lg">
        <nav className="container mx-auto flex h-16 items-center justify-between px-4">
          <Link href="/" className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
              <Link2 className="h-5 w-5 text-primary-foreground" />
            </div>
            <span className="text-xl font-bold">URLShortner</span>
          </Link>

          <div className="flex items-center gap-4">
            <Link href="/sign-in">
              <Button variant="ghost" size="sm">
                Log in
              </Button>
            </Link>
            <Link href="/sign-up">
              <Button size="sm">Get Started</Button>
            </Link>
          </div>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="container mx-auto px-4 pt-32 pb-20">
        <div className="mx-auto max-w-4xl text-center">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-muted/50 px-4 py-1.5 text-sm text-muted-foreground">
            <Zap className="h-4 w-4 text-primary" />
            <span>Built for speed and performance</span>
          </div>

          <h1 className="mb-6 text-5xl font-bold leading-tight tracking-tight text-balance sm:text-6xl lg:text-7xl">
            Shorten links.
            <br />
            <span className="text-primary">Track everything.</span>
          </h1>

          <p className="mb-8 text-lg text-muted-foreground text-balance sm:text-xl">
            The complete platform for link management. Create short URLs with
            powerful analytics, custom branding, and security features that
            scale with your business.
          </p>

          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link href="/sign-up">
              <Button size="lg" className="w-full sm:w-auto">
                Get Started Free
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
            <Link href="/dashboard">
              <Button
                size="lg"
                variant="outline"
                className="w-full sm:w-auto bg-transparent"
              >
                View Demo
              </Button>
            </Link>
          </div>
        </div>

        {/* Stats */}
        <div className="mx-auto mt-20 grid max-w-5xl grid-cols-2 gap-8 border-t border-border pt-12 lg:grid-cols-4">
          <div className="text-center">
            <div className="mb-2 text-3xl font-bold text-primary">100K+</div>
            <div className="text-sm text-muted-foreground">Links created</div>
          </div>
          <div className="text-center">
            <div className="mb-2 text-3xl font-bold text-primary">99.9%</div>
            <div className="text-sm text-muted-foreground">Uptime</div>
          </div>
          <div className="text-center">
            <div className="mb-2 text-3xl font-bold text-primary">10M+</div>
            <div className="text-sm text-muted-foreground">Clicks tracked</div>
          </div>
          <div className="text-center">
            <div className="mb-2 text-3xl font-bold text-primary">5ms</div>
            <div className="text-sm text-muted-foreground">
              Avg redirect time
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="container mx-auto px-4 py-20">
        <div className="mx-auto max-w-6xl">
          <div className="mb-16 text-center">
            <h2 className="mb-4 text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
              Everything you need for link management
            </h2>
            <p className="text-lg text-muted-foreground text-balance">
              Powerful features that help you create, track, and optimize your
              links
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {/* Feature 1 */}
            <div className="group rounded-xl border border-border bg-card p-6 transition-all hover:border-primary/50 hover:bg-card/80">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                <Link2 className="h-6 w-6 text-primary" />
              </div>
              <h3 className="mb-2 text-xl font-semibold">Custom Short Links</h3>
              <p className="text-muted-foreground leading-relaxed">
                Create branded short URLs with custom aliases that are easy to
                remember and share.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="group rounded-xl border border-border bg-card p-6 transition-all hover:border-primary/50 hover:bg-card/80">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                <BarChart3 className="h-6 w-6 text-primary" />
              </div>
              <h3 className="mb-2 text-xl font-semibold">Advanced Analytics</h3>
              <p className="text-muted-foreground leading-relaxed">
                Track clicks, devices, browsers, and referrers with detailed
                analytics dashboards.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="group rounded-xl border border-border bg-card p-6 transition-all hover:border-primary/50 hover:bg-card/80">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                <Lock className="h-6 w-6 text-primary" />
              </div>
              <h3 className="mb-2 text-xl font-semibold">
                Password Protection
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                Secure your links with password protection and expiry dates for
                sensitive content.
              </p>
            </div>

            {/* Feature 4 */}
            <div className="group rounded-xl border border-border bg-card p-6 transition-all hover:border-primary/50 hover:bg-card/80">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                <QrCode className="h-6 w-6 text-primary" />
              </div>
              <h3 className="mb-2 text-xl font-semibold">QR Code Generation</h3>
              <p className="text-muted-foreground leading-relaxed">
                Generate and download QR codes for your links with a single
                click.
              </p>
            </div>

            {/* Feature 5 */}
            <div className="group rounded-xl border border-border bg-card p-6 transition-all hover:border-primary/50 hover:bg-card/80">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                <Globe className="h-6 w-6 text-primary" />
              </div>
              <h3 className="mb-2 text-xl font-semibold">Global CDN</h3>
              <p className="text-muted-foreground leading-relaxed">
                Lightning-fast redirects powered by a global content delivery
                network.
              </p>
            </div>

            {/* Feature 6 */}
            <div className="group rounded-xl border border-border bg-card p-6 transition-all hover:border-primary/50 hover:bg-card/80">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                <Zap className="h-6 w-6 text-primary" />
              </div>
              <h3 className="mb-2 text-xl font-semibold">Bulk Operations</h3>
              <p className="text-muted-foreground leading-relaxed">
                Manage multiple links at once with powerful bulk editing and
                export features.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="container mx-auto px-4 py-20">
        <div className="mx-auto max-w-4xl rounded-2xl border border-border bg-gradient-to-br from-primary/10 via-card to-card p-12 text-center">
          <h2 className="mb-4 text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl text-balance">
            Ready to take control of your links?
          </h2>
          <p className="mb-8 text-lg text-muted-foreground text-balance">
            Join thousands of businesses and marketers who trust URLShortner for
            their link management needs.
          </p>
          <Link href="/sign-up">
            <Button size="lg" className="w-full sm:w-auto">
              Start for Free
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border">
        <div className="container mx-auto px-4 py-12">
          <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
                <Link2 className="h-5 w-5 text-primary-foreground" />
              </div>
              <span className="text-xl font-bold">URLShortner</span>
            </div>
            <p className="text-sm text-muted-foreground">
              © 2025 URLShortner. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
