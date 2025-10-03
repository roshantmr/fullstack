"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import {
  ArrowLeft,
  Star,
  MapPin,
  Wifi,
  Car,
  UtensilsCrossed,
  Waves,
  Dumbbell,
  Coffee,
  Users,
  Bed,
  Bath,
  AirVent,
} from "lucide-react"
import Link from "next/link"
import { useParams } from "next/navigation"

// Mock hotel data - in real app this would come from API
const hotelDetails = {
  1: {
    name: "Heritage Palace Hotel",
    location: "Madurai, Tamil Nadu",
    rating: 4.5,
    reviews: 1250,
    images: ["/heritage-palace-madurai.png", "/heritage-palace-room.png", "/heritage-palace-lobby.png"],
    amenities: ["wifi", "parking", "restaurant", "pool", "gym", "spa"],
    roomTypes: [
      {
        id: 1,
        type: "Deluxe Room",
        price: 3500,
        originalPrice: 4200,
        beds: "1 King Bed",
        guests: 2,
        size: "25 sqm",
        amenities: ["wifi", "ac", "tv", "minibar"],
        image: "/deluxe-room-heritage.png",
        description: "Spacious room with traditional decor and modern amenities",
      },
      {
        id: 2,
        type: "Suite",
        price: 5500,
        originalPrice: 6500,
        beds: "1 King Bed + Sofa",
        guests: 4,
        size: "45 sqm",
        amenities: ["wifi", "ac", "tv", "minibar", "balcony"],
        image: "/suite-heritage.png",
        description: "Luxurious suite with separate living area and city views",
      },
      {
        id: 3,
        type: "Royal Suite",
        price: 8500,
        originalPrice: 10000,
        beds: "2 King Beds",
        guests: 6,
        size: "65 sqm",
        amenities: ["wifi", "ac", "tv", "minibar", "balcony", "butler"],
        image: "/royal-suite-heritage.png",
        description: "Premium suite with royal treatment and panoramic temple views",
      },
    ],
    description:
      "Experience the grandeur of Tamil culture at Heritage Palace Hotel, located just minutes from the iconic Meenakshi Temple. Our hotel combines traditional architecture with modern luxury, offering guests an authentic South Indian hospitality experience.",
    highlights: [
      "Walking distance to Meenakshi Temple",
      "Traditional Tamil architecture",
      "Rooftop restaurant with temple views",
      "Ayurvedic spa treatments",
      "Cultural dance performances",
    ],
  },
}

const amenityIcons = {
  wifi: <Wifi className="w-4 h-4" />,
  parking: <Car className="w-4 h-4" />,
  restaurant: <UtensilsCrossed className="w-4 h-4" />,
  pool: <Waves className="w-4 h-4" />,
  gym: <Dumbbell className="w-4 h-4" />,
  spa: <Coffee className="w-4 h-4" />,
  ac: <AirVent className="w-4 h-4" />,
  tv: <Coffee className="w-4 h-4" />,
  minibar: <Coffee className="w-4 h-4" />,
  balcony: <Coffee className="w-4 h-4" />,
  butler: <Coffee className="w-4 h-4" />,
}

export default function HotelBooking() {
  const params = useParams()
  const hotelId = Number.parseInt(params.id as string)
  const hotel = hotelDetails[hotelId as keyof typeof hotelDetails]
  const [selectedRoom, setSelectedRoom] = useState<number | null>(null)
  const [nights, setNights] = useState(2)
  const [guests, setGuests] = useState(2)

  if (!hotel) {
    return <div>Hotel not found</div>
  }

  const selectedRoomDetails = hotel.roomTypes.find((room) => room.id === selectedRoom)

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-card border-b sticky top-0 z-10">
        <div className="max-w-6xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link href="/rooms" className="flex items-center text-primary hover:text-primary/80">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Hotels
            </Link>
            <h1 className="text-xl font-bold font-[family-name:var(--font-space-grotesk)]">Book Your Stay</h1>
          </div>
        </div>
      </header>

      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Hotel Details & Room Selection */}
          <div className="lg:col-span-2 space-y-6">
            {/* Hotel Overview */}
            <Card>
              <CardContent className="p-0">
                <div className="h-64 overflow-hidden">
                  <img
                    src={hotel.images[0] || "/placeholder.svg"}
                    alt={hotel.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <h1 className="text-2xl font-bold font-[family-name:var(--font-space-grotesk)]">{hotel.name}</h1>
                      <div className="flex items-center space-x-2 mt-2">
                        <MapPin className="w-4 h-4 text-muted-foreground" />
                        <span className="text-muted-foreground">{hotel.location}</span>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="flex items-center space-x-1 mb-1">
                        <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                        <span className="font-bold">{hotel.rating}</span>
                      </div>
                      <span className="text-sm text-muted-foreground">({hotel.reviews} reviews)</span>
                    </div>
                  </div>

                  <p className="text-muted-foreground mb-4">{hotel.description}</p>

                  <div className="space-y-3">
                    <h3 className="font-semibold">Hotel Highlights</h3>
                    <ul className="space-y-1">
                      {hotel.highlights.map((highlight, index) => (
                        <li key={index} className="text-sm text-muted-foreground flex items-center">
                          <div className="w-1.5 h-1.5 bg-primary rounded-full mr-2"></div>
                          {highlight}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex flex-wrap gap-2 mt-4">
                    {hotel.amenities.map((amenity) => (
                      <div key={amenity} className="flex items-center space-x-1 text-xs bg-muted px-2 py-1 rounded">
                        {amenityIcons[amenity as keyof typeof amenityIcons]}
                        <span className="capitalize">{amenity}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Room Selection */}
            <Card>
              <CardHeader>
                <CardTitle>Choose Your Room</CardTitle>
                <CardDescription>Select from our available room types</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {hotel.roomTypes.map((room) => (
                  <Card
                    key={room.id}
                    className={`cursor-pointer transition-all ${selectedRoom === room.id ? "ring-2 ring-primary" : "hover:shadow-md"}`}
                    onClick={() => setSelectedRoom(room.id)}
                  >
                    <CardContent className="p-4">
                      <div className="flex flex-col md:flex-row gap-4">
                        <div className="md:w-48 h-32">
                          <img
                            src={room.image || "/placeholder.svg"}
                            alt={room.type}
                            className="w-full h-full object-cover rounded"
                          />
                        </div>

                        <div className="flex-1">
                          <div className="flex justify-between items-start mb-2">
                            <h4 className="font-semibold text-lg">{room.type}</h4>
                          </div>

                          <p className="text-sm text-muted-foreground mb-3">{room.description}</p>

                          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-sm">
                            <div className="flex items-center space-x-1">
                              <Bed className="w-4 h-4 text-muted-foreground" />
                              <span>{room.beds}</span>
                            </div>
                            <div className="flex items-center space-x-1">
                              <Users className="w-4 h-4 text-muted-foreground" />
                              <span>{room.guests} guests</span>
                            </div>
                            <div className="flex items-center space-x-1">
                              <Bath className="w-4 h-4 text-muted-foreground" />
                              <span>{room.size}</span>
                            </div>
                            <div className="flex items-center space-x-1">
                              <AirVent className="w-4 h-4 text-muted-foreground" />
                              <span>A/C</span>
                            </div>
                          </div>

                          <div className="flex flex-wrap gap-1 mt-3">
                            {room.amenities.map((amenity) => (
                              <Badge key={amenity} variant="outline" className="text-xs">
                                {amenity}
                              </Badge>
                            ))}
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </CardContent>
            </Card>
          </div>

          {/* Booking Summary */}
          <div className="space-y-6">
            <Card className="sticky top-24">
              <CardHeader>
                <CardTitle>Booking Summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {selectedRoomDetails ? (
                  <>
                    <div>
                      <h4 className="font-medium">{selectedRoomDetails.type}</h4>
                      <p className="text-sm text-muted-foreground">
                        {selectedRoomDetails.beds} • {selectedRoomDetails.guests} guests
                      </p>
                    </div>

                    <Separator />

                    <Button className="w-full travel-gradient text-white border-0">Book Now</Button>
                  </>
                ) : (
                  <div className="text-center py-8">
                    <Bed className="w-12 h-12 mx-auto text-muted-foreground mb-4" />
                    <p className="text-muted-foreground">Select a room to see booking details</p>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Guest Information */}
            <Card>
              <CardHeader>
                <CardTitle>Stay Details</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex justify-between">
                  <span>Check-in</span>
                  <span className="font-medium">Dec 15, 2024</span>
                </div>
                <div className="flex justify-between">
                  <span>Check-out</span>
                  <span className="font-medium">Dec 17, 2024</span>
                </div>
                <div className="flex justify-between">
                  <span>Guests</span>
                  <span className="font-medium">{guests} adults</span>
                </div>
                <div className="flex justify-between">
                  <span>Nights</span>
                  <span className="font-medium">{nights} nights</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
