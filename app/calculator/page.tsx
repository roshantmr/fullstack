"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Calendar } from "@/components/ui/calendar"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Slider } from "@/components/ui/slider"
import { Checkbox } from "@/components/ui/checkbox"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { CalendarIcon, MapPin, Users, Bed, Download, Share, Route } from "lucide-react"
import Link from "next/link"
import { format, differenceInDays } from "date-fns"
import { cn } from "@/lib/utils"

const destinations = [
  { id: 1, name: "Madurai", state: "Tamil Nadu", avgStay: 2, highlights: ["Meenakshi Temple", "Gandhi Museum"] },
  { id: 2, name: "Ooty", state: "Tamil Nadu", avgStay: 3, highlights: ["Tea Gardens", "Nilgiri Railway"] },
  { id: 3, name: "Alleppey", state: "Kerala", avgStay: 2, highlights: ["Backwaters", "Houseboat Cruise"] },
  { id: 4, name: "Munnar", state: "Kerala", avgStay: 3, highlights: ["Tea Plantations", "Eravikulam Park"] },
  { id: 5, name: "Kochi", state: "Kerala", avgStay: 2, highlights: ["Chinese Fishing Nets", "Fort Kochi"] },
  { id: 6, name: "Chennai", state: "Tamil Nadu", avgStay: 2, highlights: ["Marina Beach", "Kapaleeshwarar Temple"] },
  { id: 7, name: "Coimbatore", state: "Tamil Nadu", avgStay: 1, highlights: ["Marudamalai Temple", "VOC Park"] },
  {
    id: 8,
    name: "Thiruvananthapuram",
    state: "Kerala",
    avgStay: 2,
    highlights: ["Padmanabhaswamy Temple", "Kovalam Beach"],
  },
]

const travelStyles = {
  budget: {
    name: "Budget Explorer",
    description: "Local transport, budget stays, street food, essential attractions",
    accommodation: "Hostels, budget hotels, homestays",
    transport: "Public buses, shared cabs, local trains",
    dining: "Street food, local eateries, self-cooking",
    activities: "Free attractions, walking tours, local experiences",
  },
  midrange: {
    name: "Comfort Traveler",
    description: "Mix of comfort and local experiences with moderate amenities",
    accommodation: "3-star hotels, boutique stays, comfortable rooms",
    transport: "Private cabs, AC buses, occasional flights",
    dining: "Restaurant meals, local specialties, hotel dining",
    activities: "Paid attractions, guided tours, cultural experiences",
  },
  luxury: {
    name: "Premium Explorer",
    description: "Luxury accommodations, private transport, fine dining experiences",
    accommodation: "5-star hotels, luxury resorts, heritage properties",
    transport: "Private cars with drivers, domestic flights, premium buses",
    dining: "Fine dining, specialty restaurants, room service",
    activities: "Exclusive experiences, private guides, premium attractions",
  },
}

export default function TripPlanner() {
  const [startDate, setStartDate] = useState<Date>()
  const [endDate, setEndDate] = useState<Date>()
  const [travelers, setTravelers] = useState(2)
  const [travelStyle, setTravelStyle] = useState<keyof typeof travelStyles>("midrange")
  const [selectedDestinations, setSelectedDestinations] = useState<number[]>([])
  const [includeFlights, setIncludeFlights] = useState(false)
  const [includeInsurance, setIncludeInsurance] = useState(false)
  const [includeGuide, setIncludeGuide] = useState(false)

  const calculateDays = () => {
    if (!startDate || !endDate) return 1
    return Math.max(1, differenceInDays(endDate, startDate) + 1)
  }

  const toggleDestination = (destId: number) => {
    setSelectedDestinations((prev) => (prev.includes(destId) ? prev.filter((id) => id !== destId) : [...prev, destId]))
  }

  const generateItinerary = () => {
    const days = calculateDays()
    const selectedDests = destinations.filter((d) => selectedDestinations.includes(d.id))

    if (selectedDests.length === 0) return []

    const itinerary = []
    let currentDay = 1

    for (const dest of selectedDests) {
      const stayDays = Math.min(dest.avgStay, days - currentDay + 1)
      for (let i = 0; i < stayDays && currentDay <= days; i++) {
        itinerary.push({
          day: currentDay,
          destination: dest.name,
          state: dest.state,
          activities: dest.highlights,
          isArrival: i === 0,
          isDeparture: i === stayDays - 1 && currentDay < days,
        })
        currentDay++
      }
    }

    return itinerary
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-card border-b sticky top-0 z-10">
        <div className="max-w-6xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link href="/" className="text-2xl font-bold text-primary font-[family-name:var(--font-space-grotesk)]">
              South India Travel
            </Link>
            <nav className="hidden md:flex space-x-6">
              <Link href="/places" className="text-muted-foreground hover:text-primary">
                Places
              </Link>
              <Link href="/buses" className="text-muted-foreground hover:text-primary">
                Buses
              </Link>
              <Link href="/trips" className="text-muted-foreground hover:text-primary">
                Trips
              </Link>
              <Link href="/rooms" className="text-muted-foreground hover:text-primary">
                Hotels
              </Link>
              <Link href="/calculator" className="text-primary font-medium">
                Planner
              </Link>
            </nav>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="hero-pattern py-12 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl font-bold mb-4 font-[family-name:var(--font-space-grotesk)]">Trip Planner</h1>
          <p className="text-xl text-muted-foreground mb-8">Create your perfect South India adventure itinerary</p>

          <div className="grid md:grid-cols-3 gap-4 text-center">
            <Card className="bg-white/80 backdrop-blur">
              <CardContent className="p-4">
                <Route className="w-8 h-8 mx-auto text-primary mb-2" />
                <h3 className="font-semibold">Smart Itinerary</h3>
                <p className="text-sm text-muted-foreground">AI-powered trip planning</p>
              </CardContent>
            </Card>
            <Card className="bg-white/80 backdrop-blur">
              <CardContent className="p-4">
                <MapPin className="w-8 h-8 mx-auto text-secondary mb-2" />
                <h3 className="font-semibold">Best Destinations</h3>
                <p className="text-sm text-muted-foreground">Curated South India experiences</p>
              </CardContent>
            </Card>
            <Card className="bg-white/80 backdrop-blur">
              <CardContent className="p-4">
                <Share className="w-8 h-8 mx-auto text-primary mb-2" />
                <h3 className="font-semibold">Export & Share</h3>
                <p className="text-sm text-muted-foreground">Save and share your itinerary</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Planner Inputs */}
          <div className="lg:col-span-2 space-y-6">
            {/* Basic Trip Details */}
            <Card>
              <CardHeader>
                <CardTitle>Trip Details</CardTitle>
                <CardDescription>Enter your basic travel information</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Start Date</Label>
                    <Popover>
                      <PopoverTrigger asChild>
                        <Button
                          variant="outline"
                          className={cn(
                            "w-full justify-start text-left font-normal",
                            !startDate && "text-muted-foreground",
                          )}
                        >
                          <CalendarIcon className="mr-2 h-4 w-4" />
                          {startDate ? format(startDate, "PPP") : "Pick start date"}
                        </Button>
                      </PopoverTrigger>
                      <PopoverContent className="w-auto p-0">
                        <Calendar mode="single" selected={startDate} onSelect={setStartDate} initialFocus />
                      </PopoverContent>
                    </Popover>
                  </div>

                  <div className="space-y-2">
                    <Label>End Date</Label>
                    <Popover>
                      <PopoverTrigger asChild>
                        <Button
                          variant="outline"
                          className={cn(
                            "w-full justify-start text-left font-normal",
                            !endDate && "text-muted-foreground",
                          )}
                        >
                          <CalendarIcon className="mr-2 h-4 w-4" />
                          {endDate ? format(endDate, "PPP") : "Pick end date"}
                        </Button>
                      </PopoverTrigger>
                      <PopoverContent className="w-auto p-0">
                        <Calendar mode="single" selected={endDate} onSelect={setEndDate} initialFocus />
                      </PopoverContent>
                    </Popover>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label>Number of Travelers: {travelers}</Label>
                  <Slider
                    value={[travelers]}
                    onValueChange={(value) => setTravelers(value[0])}
                    max={8}
                    min={1}
                    step={1}
                    className="w-full"
                  />
                  <div className="flex justify-between text-sm text-muted-foreground">
                    <span>1 person</span>
                    <span>8 people</span>
                  </div>
                </div>

                {startDate && endDate && (
                  <div className="flex items-center space-x-4 text-sm bg-muted p-3 rounded-lg">
                    <div className="flex items-center space-x-1">
                      <CalendarIcon className="w-4 h-4" />
                      <span>{calculateDays()} days</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Bed className="w-4 h-4" />
                      <span>{Math.max(0, calculateDays() - 1)} nights</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Users className="w-4 h-4" />
                      <span>{travelers} travelers</span>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Travel Style Selection */}
            <Card>
              <CardHeader>
                <CardTitle>Travel Style</CardTitle>
                <CardDescription>Choose your preferred travel experience</CardDescription>
              </CardHeader>
              <CardContent>
                <Tabs value={travelStyle} onValueChange={(value) => setTravelStyle(value as keyof typeof travelStyles)}>
                  <TabsList className="grid w-full grid-cols-3">
                    <TabsTrigger value="budget">Budget</TabsTrigger>
                    <TabsTrigger value="midrange">Comfort</TabsTrigger>
                    <TabsTrigger value="luxury">Luxury</TabsTrigger>
                  </TabsList>

                  {Object.entries(travelStyles).map(([key, style]) => (
                    <TabsContent key={key} value={key} className="mt-4">
                      <div className="space-y-3">
                        <h4 className="font-medium">{style.name}</h4>
                        <p className="text-sm text-muted-foreground">{style.description}</p>
                        <div className="grid grid-cols-1 gap-3 text-sm">
                          <div>
                            <strong>Accommodation:</strong> {style.accommodation}
                          </div>
                          <div>
                            <strong>Transport:</strong> {style.transport}
                          </div>
                          <div>
                            <strong>Dining:</strong> {style.dining}
                          </div>
                          <div>
                            <strong>Activities:</strong> {style.activities}
                          </div>
                        </div>
                      </div>
                    </TabsContent>
                  ))}
                </Tabs>
              </CardContent>
            </Card>

            {/* Destination Selection */}
            <Card>
              <CardHeader>
                <CardTitle>Destinations</CardTitle>
                <CardDescription>Select the places you want to visit</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 gap-3">
                  {destinations.map((destination) => (
                    <div key={destination.id} className="flex items-center space-x-3 p-3 border rounded-lg">
                      <Checkbox
                        id={`dest-${destination.id}`}
                        checked={selectedDestinations.includes(destination.id)}
                        onCheckedChange={() => toggleDestination(destination.id)}
                      />
                      <div className="flex-1">
                        <label htmlFor={`dest-${destination.id}`} className="font-medium cursor-pointer">
                          {destination.name}
                        </label>
                        <p className="text-sm text-muted-foreground">{destination.state}</p>
                        <div className="text-xs text-muted-foreground mt-1">{destination.highlights.join(", ")}</div>
                      </div>
                      <div className="text-right text-sm">
                        <div className="font-medium">{destination.avgStay}d</div>
                        <div className="text-muted-foreground">recommended</div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Additional Options */}
            <Card>
              <CardHeader>
                <CardTitle>Additional Services</CardTitle>
                <CardDescription>Optional services to include in your trip</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between p-3 border rounded-lg">
                  <div className="flex items-center space-x-3">
                    <Checkbox id="flights" checked={includeFlights} onCheckedChange={setIncludeFlights} />
                    <div>
                      <label htmlFor="flights" className="font-medium cursor-pointer">
                        Domestic Flights
                      </label>
                      <p className="text-sm text-muted-foreground">Include flight connections between cities</p>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between p-3 border rounded-lg">
                  <div className="flex items-center space-x-3">
                    <Checkbox id="insurance" checked={includeInsurance} onCheckedChange={setIncludeInsurance} />
                    <div>
                      <label htmlFor="insurance" className="font-medium cursor-pointer">
                        Travel Insurance
                      </label>
                      <p className="text-sm text-muted-foreground">Comprehensive travel coverage</p>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between p-3 border rounded-lg">
                  <div className="flex items-center space-x-3">
                    <Checkbox id="guide" checked={includeGuide} onCheckedChange={setIncludeGuide} />
                    <div>
                      <label htmlFor="guide" className="font-medium cursor-pointer">
                        Local Guide
                      </label>
                      <p className="text-sm text-muted-foreground">Professional tour guide services</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Itinerary Preview */}
          <div className="space-y-6">
            <Card className="sticky top-24">
              <CardHeader>
                <CardTitle>Your Itinerary</CardTitle>
                <CardDescription>
                  {startDate && endDate
                    ? `${calculateDays()} days • ${travelers} travelers`
                    : "Select destinations to preview"}
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {selectedDestinations.length > 0 && startDate && endDate ? (
                  <>
                    <div className="space-y-3">
                      {generateItinerary().map((day) => (
                        <div key={day.day} className="flex items-start space-x-3 p-3 bg-muted/50 rounded-lg">
                          <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center text-white text-sm font-bold">
                            {day.day}
                          </div>
                          <div className="flex-1">
                            <p className="font-medium">{day.destination}</p>
                            <p className="text-sm text-muted-foreground">{day.state}</p>
                            <div className="text-xs text-muted-foreground mt-1">{day.activities.join(" • ")}</div>
                            {day.isArrival && <div className="text-xs text-primary mt-1">Arrival day</div>}
                            {day.isDeparture && (
                              <div className="text-xs text-secondary mt-1">Travel to next destination</div>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="space-y-2">
                      <Button className="w-full travel-gradient text-white border-0">
                        <Download className="w-4 h-4 mr-2" />
                        Export Itinerary
                      </Button>
                      <Link href="/trips" className="block">
                        <Button variant="outline" className="w-full bg-transparent">
                          Save Trip Plan
                        </Button>
                      </Link>
                    </div>
                  </>
                ) : (
                  <div className="text-center py-8">
                    <Route className="w-12 h-12 mx-auto text-muted-foreground mb-4" />
                    <p className="text-muted-foreground">Select destinations and dates to generate your itinerary</p>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Travel Tips */}
            <Card>
              <CardHeader>
                <CardTitle>Travel Tips</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 text-sm">
                <div className="flex items-start space-x-2">
                  <div className="w-1.5 h-1.5 bg-primary rounded-full mt-2"></div>
                  <p>Book accommodations in advance for better availability</p>
                </div>
                <div className="flex items-start space-x-2">
                  <div className="w-1.5 h-1.5 bg-primary rounded-full mt-2"></div>
                  <p>Try local cuisine for authentic South Indian flavors</p>
                </div>
                <div className="flex items-start space-x-2">
                  <div className="w-1.5 h-1.5 bg-primary rounded-full mt-2"></div>
                  <p>Carry light cotton clothes and comfortable walking shoes</p>
                </div>
                <div className="flex items-start space-x-2">
                  <div className="w-1.5 h-1.5 bg-primary rounded-full mt-2"></div>
                  <p>Learn basic Tamil/Malayalam phrases for better local interaction</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
