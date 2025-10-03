"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Calendar } from "@/components/ui/calendar"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Slider } from "@/components/ui/slider"
import { CalendarIcon, MapPin, Star, Wifi, Car, Coffee, Waves, Dumbbell, UtensilsCrossed, Bed } from "lucide-react"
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
  "Munnar",
  "Ooty",
]

const hotelData = [
  {
    id: 1,
    name: "Heritage Palace Hotel",
    location: "Madurai",
    state: "Tamil Nadu",
    rating: 4.5,
    reviews: 1250,
    image: "/heritage-palace-madurai.png",
    amenities: ["wifi", "parking", "restaurant", "pool", "gym", "spa"],
    roomTypes: [
      { type: "Deluxe Room", beds: "1 King Bed", guests: 2, size: "25 sqm" },
      { type: "Suite", beds: "1 King Bed + Sofa", guests: 4, size: "45 sqm" },
      { type: "Royal Suite", beds: "2 King Beds", guests: 6, size: "65 sqm" },
    ],
    description: "Luxury heritage hotel near Meenakshi Temple with traditional Tamil architecture",
  },
  {
    id: 2,
    name: "Backwater Resort",
    location: "Alleppey",
    state: "Kerala",
    rating: 4.7,
    reviews: 890,
    image: "/backwater-resort-alleppey.png",
    amenities: ["wifi", "restaurant", "pool", "spa", "boating"],
    roomTypes: [
      { type: "Lake View Room", beds: "1 Queen Bed", guests: 2, size: "30 sqm" },
      { type: "Houseboat Suite", beds: "1 King Bed", guests: 3, size: "40 sqm" },
      { type: "Premium Villa", beds: "2 Queen Beds", guests: 6, size: "80 sqm" },
    ],
    description: "Serene resort on Kerala backwaters with traditional houseboat experiences",
  },
  {
    id: 3,
    name: "Hill Station Retreat",
    location: "Ooty",
    state: "Tamil Nadu",
    rating: 4.3,
    reviews: 675,
    image: "/hill-station-ooty.png",
    amenities: ["wifi", "parking", "restaurant", "gym", "garden"],
    roomTypes: [
      { type: "Mountain View", beds: "1 Double Bed", guests: 2, size: "22 sqm" },
      { type: "Family Room", beds: "2 Double Beds", guests: 4, size: "35 sqm" },
      { type: "Cottage", beds: "1 King + 1 Single", guests: 5, size: "50 sqm" },
    ],
    description: "Cozy retreat in the Nilgiri hills with stunning mountain views and tea garden access",
  },
  {
    id: 4,
    name: "Beach Paradise Resort",
    location: "Kochi",
    state: "Kerala",
    rating: 4.6,
    reviews: 1100,
    image: "/beach-paradise-kochi.png",
    amenities: ["wifi", "parking", "restaurant", "pool", "spa", "beach"],
    roomTypes: [
      { type: "Sea View Room", beds: "1 King Bed", guests: 2, size: "28 sqm" },
      { type: "Beach Villa", beds: "1 King + Sofa Bed", guests: 4, size: "55 sqm" },
      { type: "Presidential Suite", beds: "2 King Beds", guests: 8, size: "100 sqm" },
    ],
    description: "Luxury beachfront resort with private beach access and world-class amenities",
  },
  {
    id: 5,
    name: "Tea Garden Lodge",
    location: "Munnar",
    state: "Kerala",
    rating: 4.4,
    reviews: 520,
    image: "/tea-garden-munnar.png",
    amenities: ["wifi", "restaurant", "garden", "trekking", "spa"],
    roomTypes: [
      { type: "Garden View", beds: "1 Queen Bed", guests: 2, size: "25 sqm" },
      { type: "Tea Estate Suite", beds: "1 King Bed", guests: 3, size: "40 sqm" },
      { type: "Plantation Villa", beds: "2 Queen Beds", guests: 6, size: "70 sqm" },
    ],
    description: "Eco-friendly lodge surrounded by lush tea plantations with nature walks and bird watching",
  },
  {
    id: 6,
    name: "Temple City Hotel",
    location: "Chennai",
    state: "Tamil Nadu",
    rating: 4.2,
    reviews: 980,
    image: "/temple-city-chennai.png",
    amenities: ["wifi", "parking", "restaurant", "gym", "business"],
    roomTypes: [
      { type: "Standard Room", beds: "1 Double Bed", guests: 2, size: "20 sqm" },
      { type: "Executive Room", beds: "1 King Bed", guests: 2, size: "30 sqm" },
      { type: "Business Suite", beds: "1 King + Sofa", guests: 4, size: "45 sqm" },
    ],
    description: "Modern business hotel in the heart of Chennai with easy access to temples and shopping",
  },
]

const amenityIcons = {
  wifi: <Wifi className="w-4 h-4" />,
  parking: <Car className="w-4 h-4" />,
  restaurant: <UtensilsCrossed className="w-4 h-4" />,
  pool: <Waves className="w-4 h-4" />,
  gym: <Dumbbell className="w-4 h-4" />,
  spa: <Coffee className="w-4 h-4" />,
  beach: <Waves className="w-4 h-4" />,
  boating: <Waves className="w-4 h-4" />,
  garden: <Coffee className="w-4 h-4" />,
  trekking: <Coffee className="w-4 h-4" />,
  business: <Coffee className="w-4 h-4" />,
}

export default function RoomBooking() {
  const [location, setLocation] = useState("Madurai")
  const [checkIn, setCheckIn] = useState<Date>()
  const [checkOut, setCheckOut] = useState<Date>()
  const [guests, setGuests] = useState("2")
  const [rooms, setRooms] = useState("1")
  const [priceRange, setPriceRange] = useState([1000, 15000])
  const [sortBy, setSortBy] = useState("recommended")
  const [searchResults, setSearchResults] = useState(hotelData)

  const handleSearch = () => {
    let filtered = hotelData

    if (location) {
      filtered = filtered.filter((hotel) => hotel.location === location)
    }

    // Sort results
    if (sortBy === "rating") {
      filtered.sort((a, b) => b.rating - a.rating)
    }

    setSearchResults(filtered)
  }

  const calculateNights = () => {
    if (checkIn && checkOut) {
      const diffTime = Math.abs(checkOut.getTime() - checkIn.getTime())
      return Math.ceil(diffTime / (1000 * 60 * 60 * 24))
    }
    return 1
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
              <Link href="/rooms" className="text-primary font-medium">
                Hotels
              </Link>
            </nav>
          </div>
        </div>
      </header>

      {/* Search Section */}
      <section className="hero-pattern py-12 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold mb-4 font-[family-name:var(--font-space-grotesk)]">
              Find Your Perfect Stay
            </h1>
            <p className="text-xl text-muted-foreground">Comfortable accommodations across Tamil Nadu and Kerala</p>
          </div>

          <Card className="shadow-xl">
            <CardContent className="p-6">
              <div className="grid md:grid-cols-5 gap-4 items-end">
                <div className="space-y-2">
                  <Label htmlFor="location">Location</Label>
                  <Select value={location} onValueChange={setLocation}>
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
                  <Label>Check-in</Label>
                  <Popover>
                    <PopoverTrigger asChild>
                      <Button
                        variant="outline"
                        className={cn(
                          "w-full justify-start text-left font-normal",
                          !checkIn && "text-muted-foreground",
                        )}
                      >
                        <CalendarIcon className="mr-2 h-4 w-4" />
                        {checkIn ? format(checkIn, "MMM dd") : "Check-in"}
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0">
                      <Calendar mode="single" selected={checkIn} onSelect={setCheckIn} initialFocus />
                    </PopoverContent>
                  </Popover>
                </div>

                <div className="space-y-2">
                  <Label>Check-out</Label>
                  <Popover>
                    <PopoverTrigger asChild>
                      <Button
                        variant="outline"
                        className={cn(
                          "w-full justify-start text-left font-normal",
                          !checkOut && "text-muted-foreground",
                        )}
                      >
                        <CalendarIcon className="mr-2 h-4 w-4" />
                        {checkOut ? format(checkOut, "MMM dd") : "Check-out"}
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0">
                      <Calendar mode="single" selected={checkOut} onSelect={setCheckOut} initialFocus />
                    </PopoverContent>
                  </Popover>
                </div>

                <div className="space-y-2">
                  <Label>Guests & Rooms</Label>
                  <div className="flex space-x-2">
                    <Select value={guests} onValueChange={setGuests}>
                      <SelectTrigger className="flex-1">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {[1, 2, 3, 4, 5, 6, 7, 8].map((num) => (
                          <SelectItem key={num} value={num.toString()}>
                            {num} {num === 1 ? "Guest" : "Guests"}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <Select value={rooms} onValueChange={setRooms}>
                      <SelectTrigger className="flex-1">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {[1, 2, 3, 4, 5].map((num) => (
                          <SelectItem key={num} value={num.toString()}>
                            {num} {num === 1 ? "Room" : "Rooms"}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <Button onClick={handleSearch} className="travel-gradient text-white border-0 h-10">
                  Search Hotels
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Filters and Results */}
      <section className="py-12 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-4 gap-8">
            {/* Filters Sidebar */}
            <div className="lg:col-span-1">
              <Card className="sticky top-24">
                <CardHeader>
                  <CardTitle>Filters</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div>
                    <Label className="text-sm font-medium">Price Range (per night)</Label>
                    <div className="mt-4 space-y-3">
                      <Slider
                        value={priceRange}
                        onValueChange={setPriceRange}
                        max={15000}
                        min={1000}
                        step={500}
                        className="w-full"
                      />
                      <div className="flex justify-between text-sm text-muted-foreground">
                        <span>₹{priceRange[0]}</span>
                        <span>₹{priceRange[1]}</span>
                      </div>
                    </div>
                  </div>

                  <div>
                    <Label className="text-sm font-medium">Sort By</Label>
                    <Select value={sortBy} onValueChange={setSortBy}>
                      <SelectTrigger className="mt-2">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="recommended">Recommended</SelectItem>
                        <SelectItem value="rating">Highest Rated</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <Button onClick={handleSearch} variant="outline" className="w-full bg-transparent">
                    Apply Filters
                  </Button>
                </CardContent>
              </Card>
            </div>

            {/* Hotel Results */}
            <div className="lg:col-span-3">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold font-[family-name:var(--font-space-grotesk)]">
                  {searchResults.length} Hotels Found
                </h2>
                {checkIn && checkOut && (
                  <Badge variant="outline" className="text-sm">
                    {calculateNights()} {calculateNights() === 1 ? "night" : "nights"}
                  </Badge>
                )}
              </div>

              <div className="space-y-6">
                {searchResults.map((hotel) => (
                  <Card key={hotel.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                    <CardContent className="p-0">
                      <div className="flex flex-col lg:flex-row">
                        {/* Hotel Image */}
                        <div className="lg:w-80 h-64 lg:h-auto">
                          <img
                            src={hotel.image || "/placeholder.svg"}
                            alt={hotel.name}
                            className="w-full h-full object-cover"
                          />
                        </div>

                        {/* Hotel Details */}
                        <div className="flex-1 p-6">
                          <div className="flex flex-col lg:flex-row lg:items-start justify-between mb-4">
                            <div className="flex-1">
                              <div className="flex items-center space-x-2 mb-2">
                                <h3 className="text-xl font-bold font-[family-name:var(--font-space-grotesk)]">
                                  {hotel.name}
                                </h3>
                                <div className="flex items-center space-x-1">
                                  <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                                  <span className="font-medium">{hotel.rating}</span>
                                  <span className="text-sm text-muted-foreground">({hotel.reviews} reviews)</span>
                                </div>
                              </div>

                              <div className="flex items-center space-x-2 mb-3">
                                <MapPin className="w-4 h-4 text-muted-foreground" />
                                <span className="text-muted-foreground">
                                  {hotel.location}, {hotel.state}
                                </span>
                              </div>

                              <p className="text-sm text-muted-foreground mb-4">{hotel.description}</p>

                              <div className="flex flex-wrap gap-2 mb-4">
                                {hotel.amenities.slice(0, 6).map((amenity) => (
                                  <div
                                    key={amenity}
                                    className="flex items-center space-x-1 text-xs bg-muted px-2 py-1 rounded"
                                  >
                                    {amenityIcons[amenity as keyof typeof amenityIcons]}
                                    <span className="capitalize">{amenity}</span>
                                  </div>
                                ))}
                              </div>
                            </div>

                            <div className="lg:text-right lg:ml-6">
                              <div className="mb-2">
                                {hotel.roomTypes.map((roomType) => (
                                  <div key={roomType.type} className="mb-2">
                                    <span className="text-sm text-muted-foreground">{roomType.type}</span>
                                    <div className="text-2xl font-bold text-primary">₹{roomType.price}</div>
                                    <div className="text-sm text-muted-foreground">
                                      {roomType.beds}, {roomType.guests} guests, {roomType.size}
                                    </div>
                                  </div>
                                ))}
                              </div>

                              {checkIn && checkOut && (
                                <div className="text-sm text-muted-foreground mb-4">
                                  Total: ₹{(hotel.pricePerNight * calculateNights()).toLocaleString()}
                                </div>
                              )}

                              <Link href={`/rooms/${hotel.id}/book`}>
                                <Button className="travel-gradient text-white border-0 w-full lg:w-auto">
                                  View Rooms
                                </Button>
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
                  <Bed className="w-16 h-16 mx-auto text-muted-foreground mb-4" />
                  <h3 className="text-xl font-semibold mb-2">No hotels found</h3>
                  <p className="text-muted-foreground">Try adjusting your search criteria or price range</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
