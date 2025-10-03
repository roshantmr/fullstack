"use client"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { MapPin, Users, Calendar, Star, Calculator } from "lucide-react"
import Link from "next/link"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative hero-pattern py-20 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <h1 className="font-bold text-4xl md:text-6xl mb-6 text-foreground font-[family-name:var(--font-space-grotesk)]">
            Discover South India
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-muted-foreground max-w-3xl mx-auto">
            Plan your perfect journey through Tamil Nadu and Kerala - from ancient temples to serene backwaters
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/auth/customer">
              <Button size="lg" className="travel-gradient text-white border-0 hover:opacity-90">
                Start Planning Your Trip
              </Button>
            </Link>
            <Link href="/auth/admin">
              <Button
                size="lg"
                variant="outline"
                className="border-primary text-primary hover:bg-primary hover:text-white bg-transparent"
              >
                Admin Login
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12 font-[family-name:var(--font-space-grotesk)]">
            Everything You Need for Your Journey
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-6">
            <Link href="/places">
              <Card className="text-center hover:shadow-lg transition-shadow cursor-pointer">
                <CardHeader>
                  <MapPin className="w-12 h-12 mx-auto text-primary mb-4" />
                  <CardTitle>Tourist Places</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription>
                    Explore breathtaking destinations across Tamil Nadu and Kerala with detailed guides
                  </CardDescription>
                </CardContent>
              </Card>
            </Link>

            <Link href="/buses">
              <Card className="text-center hover:shadow-lg transition-shadow cursor-pointer">
                <CardHeader>
                  <Users className="w-12 h-12 mx-auto text-secondary mb-4" />
                  <CardTitle>Bus Booking</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription>
                    Book comfortable buses for your journey with real-time availability and pricing
                  </CardDescription>
                </CardContent>
              </Card>
            </Link>

            <Link href="/trips">
              <Card className="text-center hover:shadow-lg transition-shadow cursor-pointer">
                <CardHeader>
                  <Calendar className="w-12 h-12 mx-auto text-primary mb-4" />
                  <CardTitle>Trip Planning</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription>
                    Create detailed itineraries with dates, destinations, and activities
                  </CardDescription>
                </CardContent>
              </Card>
            </Link>

            <Link href="/rooms">
              <Card className="text-center hover:shadow-lg transition-shadow cursor-pointer">
                <CardHeader>
                  <Star className="w-12 h-12 mx-auto text-secondary mb-4" />
                  <CardTitle>Room Booking</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription>Find and book the perfect accommodation for your stay</CardDescription>
                </CardContent>
              </Card>
            </Link>

            <Link href="/calculator">
              <Card className="text-center hover:shadow-lg transition-shadow cursor-pointer">
                <CardHeader>
                  <Calculator className="w-12 h-12 mx-auto text-primary mb-4" />
                  <CardTitle>Cost Calculator</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription>Estimate your trip budget with detailed cost breakdown and planning</CardDescription>
                </CardContent>
              </Card>
            </Link>
          </div>
        </div>
      </section>

      {/* Popular Destinations Preview */}
      <section className="py-16 px-4 bg-muted/30">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12 font-[family-name:var(--font-space-grotesk)]">
            Popular Destinations
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <Card className="overflow-hidden hover:shadow-lg transition-shadow">
              <div className="h-48 bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center">
                <img
                  src="/meenakshi-temple-madurai.png"
                  alt="Meenakshi Temple"
                  className="w-full h-full object-cover"
                />
              </div>
              <CardHeader>
                <CardTitle>Madurai</CardTitle>
                <CardDescription>Famous for the magnificent Meenakshi Temple</CardDescription>
              </CardHeader>
            </Card>

            <Card className="overflow-hidden hover:shadow-lg transition-shadow">
              <div className="h-48 bg-gradient-to-br from-secondary/20 to-primary/20 flex items-center justify-center">
                <img
                  src="/kerala-backwaters-alleppey-houseboat.png"
                  alt="Kerala Backwaters"
                  className="w-full h-full object-cover"
                />
              </div>
              <CardHeader>
                <CardTitle>Alleppey</CardTitle>
                <CardDescription>Serene backwaters and traditional houseboats</CardDescription>
              </CardHeader>
            </Card>

            <Card className="overflow-hidden hover:shadow-lg transition-shadow">
              <div className="h-48 bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center">
                <img src="/ooty-tea-gardens.png" alt="Ooty Hill Station" className="w-full h-full object-cover" />
              </div>
              <CardHeader>
                <CardTitle>Ooty</CardTitle>
                <CardDescription>Beautiful hill station with tea gardens</CardDescription>
              </CardHeader>
            </Card>
          </div>

          <div className="text-center mt-8">
            <Link href="/places">
              <Button size="lg" className="travel-gradient text-white border-0">
                Explore All Places
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-card py-8 px-4 border-t">
        <div className="max-w-6xl mx-auto text-center">
          <p className="text-muted-foreground">
            © 2024 South India Travel Planner. Discover the magic of Tamil Nadu and Kerala.
          </p>
        </div>
      </footer>
    </div>
  )
}
