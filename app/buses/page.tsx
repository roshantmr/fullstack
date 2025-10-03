"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Calendar } from "@/components/ui/calendar"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Bus, MapPin, CalendarIcon, Clock, Star, Wifi, Zap, Coffee, Tv, ArrowLeftRight, Users } from "lucide-react"
import Link from "next/link"
import { format } from "date-fns"
import { cn } from "@/lib/utils"

const cities = [
  "Chennai",
  "Madurai",
  "Coimbatore",
  "Trichy",
  "Salem",
  "Tirunelveli",
  "Kochi",
  "Thiruvananthapuram",
  "Kozhikode",
  "Thrissur",
  "Kollam",
  "Alappuzha",
]

const busData = [
  {
    id: 1,
    operator: "Kerala State Transport",
    busType: "Volvo A/C Sleeper",
    from: "Chennai",
    to: "Kochi",
    departureTime: "22:30",
    arrivalTime: "06:30",
    duration: "8h 00m",
    rating: 4.5,
    seats: 28,
    image: "/kerala-volvo-bus.png",
    amenities: ["wifi", "charging", "entertainment", "meals"],
  },
  {
    id: 2,
    operator: "Tamil Nadu Transport",
    busType: "Semi Sleeper A/C",
    from: "Madurai",
    to: "Thiruvananthapuram",
    departureTime: "21:00",
    arrivalTime: "05:00",
    duration: "8h 00m",
    rating: 4.3,
    seats: 35,
    image: "/tamilnadu-semi-sleeper.png",
    amenities: ["wifi", "charging", "entertainment"],
  },
  {
    id: 3,
    operator: "South India Travels",
    busType: "Luxury Volvo",
    from: "Coimbatore",
    to: "Kozhikode",
    departureTime: "23:00",
    arrivalTime: "04:30",
    duration: "5h 30m",
    rating: 4.7,
    seats: 32,
    image: "/luxury-volvo-bus.png",
    amenities: ["wifi", "charging", "entertainment", "meals"],
  },
  {
    id: 4,
    operator: "Express Travels",
    busType: "Multi-Axle A/C",
    from: "Chennai",
    to: "Madurai",
    departureTime: "22:00",
    arrivalTime: "06:00",
    duration: "8h 00m",
    rating: 4.2,
    seats: 40,
    image: "/express-multi-axle.png",
    amenities: ["wifi", "charging"],
  },
  {
    id: 5,
    operator: "Kerala Express",
    busType: "Sleeper Coach",
    from: "Trichy",
    to: "Thrissur",
    departureTime: "20:30",
    arrivalTime: "05:30",
    duration: "9h 00m",
    rating: 4.4,
    seats: 30,
    image: "/kerala-sleeper-coach.png",
    amenities: ["wifi", "charging", "entertainment"],
  },
  {
    id: 6,
    operator: "Premium Travels",
    busType: "Volvo Multi-Axle",
    from: "Salem",
    to: "Kollam",
    departureTime: "21:30",
    arrivalTime: "07:00",
    duration: "9h 30m",
    rating: 4.6,
    seats: 26,
    image: "/premium-volvo-multi.png",
    amenities: ["wifi", "charging", "entertainment", "meals"],
  },
]

const amenityIcons = {
  wifi: <Wifi className="w-4 h-4" />,
  charging: <Zap className="w-4 h-4" />,
  entertainment: <Tv className="w-4 h-4" />,
  meals: <Coffee className="w-4 h-4" />,
}

export default function BusBooking() {
  const [fromCity, setFromCity] = useState("Chennai")
  const [toCity, setToCity] = useState("Kochi")
  const [date, setDate] = useState<Date>()
  const [busType, setBusType] = useState("")
  const [searchResults, setSearchResults] = useState(busData)

  const handleSearch = () => {
    let filtered = busData

    if (fromCity) {
      filtered = filtered.filter((bus) => bus.from === fromCity)
    }
    if (toCity) {
      filtered = filtered.filter((bus) => bus.to === toCity)
    }
    if (busType) {
      filtered = filtered.filter((bus) => bus.busType.toLowerCase().includes(busType.toLowerCase()))
    }

    setSearchResults(filtered)
  }

  const swapCities = () => {
    const temp = fromCity
    setFromCity(toCity)
    setToCity(temp)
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
              <Link href="/buses" className="text-primary font-medium">
                Buses
              </Link>
              <Link href="/trips" className="text-muted-foreground hover:text-primary">
                Trips
              </Link>
              <Link href="/rooms" className="text-muted-foreground hover:text-primary">
                Hotels
              </Link>
            </nav>
          </div>
        </div>
      </header>

      {/* Search Section */}
      <section className="hero-pattern py-12 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold mb-4 font-[family-name:var(--font-space-grotesk)]">
              Book Your Bus Journey
            </h1>
            <p className="text-xl text-muted-foreground">
              Comfortable and affordable bus travel across Tamil Nadu and Kerala
            </p>
          </div>

          <Card className="shadow-xl">
            <CardContent className="p-6">
              <div className="grid md:grid-cols-5 gap-4 items-end">
                <div className="space-y-2">
                  <Label htmlFor="from">From</Label>
                  <Select value={fromCity} onValueChange={setFromCity}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select city" />
                    </SelectTrigger>
                    <SelectContent>
                      {cities.map((city) => (
                        <SelectItem key={city} value={city}>
                          {city}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="flex justify-center">
                  <Button variant="outline" size="icon" onClick={swapCities} className="rounded-full bg-transparent">
                    <ArrowLeftRight className="w-4 h-4" />
                  </Button>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="to">To</Label>
                  <Select value={toCity} onValueChange={setToCity}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select city" />
                    </SelectTrigger>
                    <SelectContent>
                      {cities.map((city) => (
                        <SelectItem key={city} value={city}>
                          {city}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label>Date</Label>
                  <Popover>
                    <PopoverTrigger asChild>
                      <Button
                        variant="outline"
                        className={cn("w-full justify-start text-left font-normal", !date && "text-muted-foreground")}
                      >
                        <CalendarIcon className="mr-2 h-4 w-4" />
                        {date ? format(date, "PPP") : "Pick a date"}
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0">
                      <Calendar mode="single" selected={date} onSelect={setDate} initialFocus />
                    </PopoverContent>
                  </Popover>
                </div>

                <Button onClick={handleSearch} className="travel-gradient text-white border-0 h-10">
                  Search Buses
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Bus Results */}
      <section className="py-12 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-bold font-[family-name:var(--font-space-grotesk)]">
              Available Buses ({searchResults.length})
            </h2>
            <Select value={busType} onValueChange={setBusType}>
              <SelectTrigger className="w-48">
                <SelectValue placeholder="Filter by bus type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Types</SelectItem>
                <SelectItem value="volvo">Volvo</SelectItem>
                <SelectItem value="sleeper">Sleeper</SelectItem>
                <SelectItem value="semi">Semi Sleeper</SelectItem>
                <SelectItem value="luxury">Luxury</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-4">
            {searchResults.map((bus) => (
              <Card key={bus.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                <CardContent className="p-0">
                  <div className="flex flex-col md:flex-row">
                    {/* Bus Image */}
                    <div className="md:w-64 h-48 md:h-auto">
                      <img
                        src={bus.image || "/placeholder.svg"}
                        alt={bus.busType}
                        className="w-full h-full object-cover"
                      />
                    </div>

                    {/* Bus Details */}
                    <div className="flex-1 p-6">
                      <div className="flex flex-col md:flex-row md:items-center justify-between mb-4">
                        <div>
                          <h3 className="text-xl font-bold font-[family-name:var(--font-space-grotesk)]">
                            {bus.operator}
                          </h3>
                          <p className="text-muted-foreground">{bus.busType}</p>
                        </div>
                        <div className="flex items-center space-x-2 mt-2 md:mt-0">
                          <Badge className="bg-primary text-white">
                            <Star className="w-3 h-3 mr-1" />
                            {bus.rating}
                          </Badge>
                          <Badge variant="outline">
                            <Users className="w-3 h-3 mr-1" />
                            {bus.seats} seats
                          </Badge>
                        </div>
                      </div>

                      <div className="grid md:grid-cols-3 gap-4 mb-4">
                        <div className="flex items-center space-x-2">
                          <MapPin className="w-4 h-4 text-primary" />
                          <div>
                            <p className="font-medium">{bus.from}</p>
                            <p className="text-sm text-muted-foreground">{bus.departureTime}</p>
                          </div>
                        </div>

                        <div className="flex items-center justify-center">
                          <div className="text-center">
                            <Clock className="w-4 h-4 mx-auto text-muted-foreground mb-1" />
                            <p className="text-sm text-muted-foreground">{bus.duration}</p>
                          </div>
                        </div>

                        <div className="flex items-center space-x-2">
                          <MapPin className="w-4 h-4 text-secondary" />
                          <div>
                            <p className="font-medium">{bus.to}</p>
                            <p className="text-sm text-muted-foreground">{bus.arrivalTime}</p>
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center justify-between">
                        <div className="flex space-x-2">
                          {bus.amenities.map((amenity) => (
                            <div
                              key={amenity}
                              className="flex items-center space-x-1 text-xs text-muted-foreground bg-muted px-2 py-1 rounded"
                            >
                              {amenityIcons[amenity as keyof typeof amenityIcons]}
                              <span className="capitalize">{amenity}</span>
                            </div>
                          ))}
                        </div>

                        <div className="flex items-center space-x-4">
                          <div className="text-right">
                            <p className="text-2xl font-bold text-primary">₹{bus.price}</p>
                            <p className="text-sm text-muted-foreground">per person</p>
                          </div>
                          <Link href={`/buses/${bus.id}/seats`}>
                            <Button className="travel-gradient text-white border-0">Select Seats</Button>
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {searchResults.length === 0 && (
            <div className="text-center py-12">
              <Bus className="w-16 h-16 mx-auto text-muted-foreground mb-4" />
              <h3 className="text-xl font-semibold mb-2">No buses found</h3>
              <p className="text-muted-foreground">Try adjusting your search criteria or select different cities</p>
            </div>
          )}
        </div>
      </section>
    </div>
  )
}
