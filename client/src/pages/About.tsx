import { Link } from "wouter";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Pizza, Globe, Sparkles, MapPin, ExternalLink } from "lucide-react";

export default function About() {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="border-b bg-white sticky top-0 z-10">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 text-xl font-bold text-red-600">
            <Pizza className="w-6 h-6" />
            1z.pizza
          </Link>
          <nav className="flex gap-6">
            <Link href="/about" className="text-red-600 font-medium">
              About
            </Link>
            <Link href="/cities" className="text-gray-600 hover:text-gray-900">
              Cities
            </Link>
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 py-12">
        <div className="container mx-auto px-4 max-w-4xl">
          {/* Hero Section */}
          <div className="text-center mb-16">
            <h1 className="text-5xl font-bold mb-6">
              About 1z.pizza 🍕
            </h1>
            <p className="text-xl text-gray-600 leading-relaxed">
              Part of the <span className="font-semibold text-red-600">1z ecosystem</span> — a family of interconnected, AI-powered web projects that each specialize in simple, useful domains.
            </p>
          </div>

          {/* Mission Section */}
          <Card className="mb-12">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-2xl">
                <Sparkles className="w-6 h-6 text-red-600" />
                Our Mission
              </CardTitle>
            </CardHeader>
            <CardContent className="text-lg text-gray-700 space-y-4">
              <p>
                <strong>1z.pizza</strong> focuses on a single action: discovering the best pizza restaurants near you. We believe in simplicity, speed, and intelligence.
              </p>
              <p>
                Each site in the 1z family (like <strong>1z.coffee</strong>, <strong>1z.games</strong>, <strong>1z.life</strong>) specializes in one thing and does it exceptionally well — powered by AI, location awareness, and high-end minimal design.
              </p>
            </CardContent>
          </Card>

          {/* Features Grid */}
          <div className="grid md:grid-cols-2 gap-6 mb-12">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <MapPin className="w-5 h-5 text-red-600" />
                  Location-Aware
                </CardTitle>
                <CardDescription>
                  Instantly detects your location or search any city worldwide
                </CardDescription>
              </CardHeader>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-red-600" />
                  AI-Powered
                </CardTitle>
                <CardDescription>
                  Smart review summaries and intelligent ranking algorithms
                </CardDescription>
              </CardHeader>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Globe className="w-5 h-5 text-red-600" />
                  Real-Time Data
                </CardTitle>
                <CardDescription>
                  Live restaurant information from Google Places API
                </CardDescription>
              </CardHeader>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Pizza className="w-5 h-5 text-red-600" />
                  Pizza-Focused
                </CardTitle>
                <CardDescription>
                  Curated results showing only the best pizza places
                </CardDescription>
              </CardHeader>
            </Card>
          </div>

          {/* 1z Ecosystem Section */}
          <Card className="mb-12 bg-gradient-to-br from-red-50 to-white">
            <CardHeader>
              <CardTitle className="text-2xl">The 1z Ecosystem</CardTitle>
              <CardDescription className="text-base">
                Simple, intelligent, and interconnected web experiences
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-gray-700">
                The 1z family is built on the principle that the best tools focus on doing one thing exceptionally well. Each project in the ecosystem shares the same DNA: minimal design, AI intelligence, and instant results.
              </p>
              <div className="pt-4">
                <a
                  href="https://sevenz.io"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-red-600 hover:text-red-700 font-medium text-lg"
                >
                  <Globe className="w-5 h-5" />
                  Visit sevenz.io to explore more
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            </CardContent>
          </Card>

          {/* CTA Section */}
          <div className="text-center py-12">
            <h2 className="text-3xl font-bold mb-4">Ready to find great pizza?</h2>
            <p className="text-gray-600 mb-8 text-lg">
              Start exploring the best pizza restaurants in your area
            </p>
            <Link href="/">
              <button className="bg-red-600 hover:bg-red-700 text-white px-8 py-4 rounded-lg text-lg font-medium transition-colors">
                Find Pizza Near You
              </button>
            </Link>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t py-8">
        <div className="container mx-auto px-4 text-center text-gray-600">
          <div className="flex items-center justify-center gap-2 mb-2">
            <Pizza className="w-5 h-5 text-red-600" />
            <span>Part of the 1z ecosystem</span>
          </div>
          <div className="flex justify-center gap-6 text-sm">
            <a href="https://sevenz.io" target="_blank" rel="noopener noreferrer" className="hover:text-gray-900">
              sevenz.io
            </a>
            <span>•</span>
            <Link href="/cities" className="hover:text-gray-900">
              Cities
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
