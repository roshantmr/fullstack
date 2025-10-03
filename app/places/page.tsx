"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { MapPin, Search, Star, Clock, Camera, Map } from "lucide-react"
import Link from "next/link"
import InteractiveMap from "@/components/interactive-map"

const tamilNaduPlaces = [
  {
    id: 1,
    name: "Meenakshi Temple, Madurai",
    description: "Ancient temple complex dedicated to Goddess Meenakshi with stunning Dravidian architecture",
    image: "/meenakshi-temple-madurai.png",
    rating: 4.8,
    duration: "2-3 hours",
    category: "Temple",
    highlights: ["Dravidian Architecture", "Religious Significance", "Cultural Heritage"],
  },
  {
    id: 2,
    name: "Ooty Hill Station",
    description: "Beautiful hill station known for tea gardens, pleasant climate and scenic beauty",
    image: "/ooty-tea-gardens.png",
    rating: 4.6,
    duration: "2-3 days",
    category: "Hill Station",
    highlights: ["Tea Gardens", "Pleasant Climate", "Toy Train"],
  },
  {
    id: 3,
    name: "Mahabalipuram Shore Temple",
    description: "UNESCO World Heritage site with ancient rock-cut temples by the sea",
    image: "/mahabalipuram-shore-temple.png",
    rating: 4.7,
    duration: "3-4 hours",
    category: "Heritage",
    highlights: ["UNESCO Site", "Rock Cut Architecture", "Beach Location"],
  },
  {
    id: 4,
    name: "Kodaikanal Lake",
    description: "Star-shaped artificial lake surrounded by hills and beautiful gardens",
    image: "/kodaikanal-lake.png",
    rating: 4.5,
    duration: "1-2 days",
    category: "Lake",
    highlights: ["Boating", "Hill Views", "Pleasant Weather"],
  },
  {
    id: 5,
    name: "Thanjavur Brihadeeswarar Temple",
    description: "Magnificent Chola temple showcasing ancient Tamil architecture and art",
    image: "/thanjavur-temple.png",
    rating: 4.9,
    duration: "2-3 hours",
    category: "Temple",
    highlights: ["Chola Architecture", "Ancient Art", "UNESCO Site"],
  },
  {
    id: 6,
    name: "Rameswaram Temple",
    description: "Sacred pilgrimage site with longest temple corridor in the world",
    image: "/rameswaram-temple.png",
    rating: 4.8,
    duration: "4-5 hours",
    category: "Temple",
    highlights: ["Pilgrimage Site", "Longest Corridor", "Island Location"],
  },
]

const keralaPlaces = [
  {
    id: 7,
    name: "Alleppey Backwaters",
    description: "Serene network of canals, rivers and lakes with traditional houseboat experiences",
    image: "/kerala-backwaters-alleppey-houseboat.png",
    rating: 4.9,
    duration: "1-2 days",
    category: "Backwaters",
    highlights: ["Houseboat Stay", "Scenic Beauty", "Traditional Culture"],
  },
  {
    id: 8,
    name: "Munnar Tea Plantations",
    description: "Rolling hills covered with lush green tea plantations and misty mountains",
    image: "/munnar-tea-plantations.png",
    rating: 4.7,
    duration: "2-3 days",
    category: "Hill Station",
    highlights: ["Tea Gardens", "Mountain Views", "Cool Climate"],
  },
  {
    id: 9,
    name: "Kochi Chinese Fishing Nets",
    description: "Historic port city with iconic Chinese fishing nets and colonial architecture",
    image: "/kochi-chinese-nets.png",
    rating: 4.6,
    duration: "1-2 days",
    category: "Heritage",
    highlights: ["Chinese Nets", "Colonial History", "Spice Markets"],
  },
  {
    id: 10,
    name: "Thekkady Periyar Wildlife",
    description: "Wildlife sanctuary famous for elephant sightings and spice plantations",
    image: "/thekkady-periyar.png",
    rating: 4.5,
    duration: "1-2 days",
    category: "Wildlife",
    highlights: ["Elephant Safari", "Spice Gardens", "Boat Rides"],
  },
  {
    id: 11,
    name: "Varkala Beach Cliffs",
    description: "Dramatic cliffs overlooking pristine beaches with natural springs",
    image: "/varkala-beach-cliffs.png",
    rating: 4.6,
    duration: "2-3 days",
    category: "Beach",
    highlights: ["Cliff Views", "Natural Springs", "Ayurvedic Treatments"],
  },
  {
    id: 12,
    name: "Wayanad Hill Station",
    description: "Lush green hills with waterfalls, wildlife sanctuaries and tribal culture",
    image: "/wayanad-hills.png",
    rating: 4.4,
    duration: "2-3 days",
    category: "Hill Station",
    highlights: ["Waterfalls", "Wildlife", "Tribal Culture"],
  },
]

export default function TouristPlaces() {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("All")
  const [showMap, setShowMap] = useState(false) // Added map toggle state

  const filterPlaces = (places: typeof tamilNaduPlaces) => {
    return places.filter((place) => {
      const matchesSearch =
        place.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        place.description.toLowerCase().includes(searchTerm.toLowerCase())
      const matchesCategory = selectedCategory === "All" || place.category === selectedCategory
      return matchesSearch && matchesCategory
    })
  }

  const categories = ["All", "Temple", "Hill Station", "Heritage", "Beach", "Backwaters", "Wildlife", "Lake"]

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
              <Link href="/places" className="text-primary font-medium">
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
            </nav>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="hero-pattern py-16 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6 font-[family-name:var(--font-space-grotesk)]">
            Discover Amazing Places
          </h1>
          <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto">
            Explore the rich heritage, natural beauty, and cultural treasures of Tamil Nadu and Kerala
          </p>

          {/* Search and Filter */}
          <div className="max-w-2xl mx-auto space-y-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
              <Input
                placeholder="Search places, temples, hill stations..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>

            <div className="flex flex-wrap gap-2 justify-center">
              {categories.map((category) => (
                <Button
                  key={category}
                  variant={selectedCategory === category ? "default" : "outline"}
                  size="sm"
                  onClick={() => setSelectedCategory(category)}
                  className={selectedCategory === category ? "travel-gradient text-white border-0" : ""}
                >
                  {category}
                </Button>
              ))}
            </div>

            <div className="flex justify-center">
              <Button
                variant={showMap ? "default" : "outline"}
                onClick={() => setShowMap(!showMap)}
                className="flex items-center gap-2"
              >
                <Map className="w-4 h-4" />
                {showMap ? "Hide Map" : "Show Map"}
              </Button>
            </div>
          </div>
        </div>
      </section>

      {showMap && (
        <section className="py-8 px-4 bg-muted/30">
          <div className="max-w-6xl mx-auto">
            <InteractiveMap selectedState="All" />
          </div>
        </section>
      )}

      {/* Places Gallery */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <Tabs defaultValue="tamilnadu" className="w-full">
            <TabsList className="grid w-full grid-cols-2 mb-8">
              <TabsTrigger value="tamilnadu">Tamil Nadu</TabsTrigger>
              <TabsTrigger value="kerala">Kerala</TabsTrigger>
            </TabsList>

            <TabsContent value="tamilnadu">
              {showMap && (
                <div className="mb-8">
                  <InteractiveMap selectedState="Tamil Nadu" />
                </div>
              )}

              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filterPlaces(tamilNaduPlaces).map((place) => (
                  <Card key={place.id} className="overflow-hidden hover:shadow-lg transition-all duration-300 group">
                    <div className="relative h-48 overflow-hidden">
                      <img
                        src={place.image || "/placeholder.svg"}
                        alt={place.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                      <div className="absolute top-4 right-4">
                        <Badge className="bg-primary text-white">
                          <Star className="w-3 h-3 mr-1" />
                          {place.rating}
                        </Badge>
                      </div>
                      <div className="absolute bottom-4 left-4">
                        <Badge variant="secondary" className="bg-white/90 text-foreground">
                          <Camera className="w-3 h-3 mr-1" />
                          {place.category}
                        </Badge>
                      </div>
                    </div>
                    <CardHeader>
                      <CardTitle className="text-lg font-[family-name:var(--font-space-grotesk)]">
                        {place.name}
                      </CardTitle>
                      <CardDescription className="line-clamp-2">{place.description}</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center text-sm text-muted-foreground">
                          <Clock className="w-4 h-4 mr-1" />
                          {place.duration}
                        </div>
                        <div className="flex items-center text-sm text-muted-foreground">
                          <MapPin className="w-4 h-4 mr-1" />
                          Tamil Nadu
                        </div>
                      </div>

                      <div className="flex flex-wrap gap-1 mb-4">
                        {place.highlights.slice(0, 2).map((highlight, index) => (
                          <Badge key={index} variant="outline" className="text-xs">
                            {highlight}
                          </Badge>
                        ))}
                      </div>

                      <Button className="w-full travel-gradient text-white border-0">Add to Trip</Button>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="kerala">
              {showMap && (
                <div className="mb-8">
                  <InteractiveMap selectedState="Kerala" />
                </div>
              )}

              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filterPlaces(keralaPlaces).map((place) => (
                  <Card key={place.id} className="overflow-hidden hover:shadow-lg transition-all duration-300 group">
                    <div className="relative h-48 overflow-hidden">
                      <img
                        src={place.image || "/placeholder.svg"}
                        alt={place.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                      <div className="absolute top-4 right-4">
                        <Badge className="bg-primary text-white">
                          <Star className="w-3 h-3 mr-1" />
                          {place.rating}
                        </Badge>
                      </div>
                      <div className="absolute bottom-4 left-4">
                        <Badge variant="secondary" className="bg-white/90 text-foreground">
                          <Camera className="w-3 h-3 mr-1" />
                          {place.category}
                        </Badge>
                      </div>
                    </div>
                    <CardHeader>
                      <CardTitle className="text-lg font-[family-name:var(--font-space-grotesk)]">
                        {place.name}
                      </CardTitle>
                      <CardDescription className="line-clamp-2">{place.description}</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center text-sm text-muted-foreground">
                          <Clock className="w-4 h-4 mr-1" />
                          {place.duration}
                        </div>
                        <div className="flex items-center text-sm text-muted-foreground">
                          <MapPin className="w-4 h-4 mr-1" />
                          Kerala
                        </div>
                      </div>

                      <div className="flex flex-wrap gap-1 mb-4">
                        {place.highlights.slice(0, 2).map((highlight, index) => (
                          <Badge key={index} variant="outline" className="text-xs">
                            {highlight}
                          </Badge>
                        ))}
                      </div>

                      <Button className="w-full bg-secondary hover:bg-secondary/90 text-white">Add to Trip</Button>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </section>
    </div>
  )
}
