"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Navigation, Maximize2, Minimize2 } from "lucide-react"

interface Location {
  id: number
  name: string
  lat: number
  lng: number
  category: string
  state: string
  description: string
  image: string
}

const locations: Location[] = [
  // Tamil Nadu locations
  {
    id: 1,
    name: "Meenakshi Temple, Madurai",
    lat: 9.9195,
    lng: 78.1193,
    category: "Temple",
    state: "Tamil Nadu",
    description: "Ancient temple complex with stunning Dravidian architecture",
    image: "/meenakshi-temple-madurai.png",
  },
  {
    id: 2,
    name: "Ooty Hill Station",
    lat: 11.4064,
    lng: 76.6932,
    category: "Hill Station",
    state: "Tamil Nadu",
    description: "Beautiful hill station with tea gardens",
    image: "/ooty-tea-gardens.png",
  },
  {
    id: 3,
    name: "Mahabalipuram Shore Temple",
    lat: 12.6208,
    lng: 80.1982,
    category: "Heritage",
    state: "Tamil Nadu",
    description: "UNESCO World Heritage site with rock-cut temples",
    image: "/mahabalipuram-shore-temple.png",
  },
  {
    id: 4,
    name: "Kodaikanal Lake",
    lat: 10.2381,
    lng: 77.4892,
    category: "Lake",
    state: "Tamil Nadu",
    description: "Star-shaped artificial lake surrounded by hills",
    image: "/kodaikanal-lake.png",
  },
  {
    id: 5,
    name: "Thanjavur Brihadeeswarar Temple",
    lat: 10.7825,
    lng: 79.1378,
    category: "Temple",
    state: "Tamil Nadu",
    description: "Magnificent Chola temple",
    image: "/thanjavur-temple.png",
  },
  {
    id: 6,
    name: "Rameswaram Temple",
    lat: 9.2876,
    lng: 79.3129,
    category: "Temple",
    state: "Tamil Nadu",
    description: "Sacred pilgrimage site",
    image: "/rameswaram-temple.png",
  },

  // Kerala locations
  {
    id: 7,
    name: "Alleppey Backwaters",
    lat: 9.4981,
    lng: 76.3388,
    category: "Backwaters",
    state: "Kerala",
    description: "Serene network of canals and rivers",
    image: "/kerala-backwaters-alleppey-houseboat.png",
  },
  {
    id: 8,
    name: "Munnar Tea Plantations",
    lat: 10.0889,
    lng: 77.0595,
    category: "Hill Station",
    state: "Kerala",
    description: "Rolling hills with tea plantations",
    image: "/munnar-tea-plantations.png",
  },
  {
    id: 9,
    name: "Kochi Chinese Fishing Nets",
    lat: 9.9312,
    lng: 76.2673,
    category: "Heritage",
    state: "Kerala",
    description: "Historic port city with Chinese fishing nets",
    image: "/kochi-chinese-nets.png",
  },
  {
    id: 10,
    name: "Thekkady Periyar Wildlife",
    lat: 9.5916,
    lng: 77.1025,
    category: "Wildlife",
    state: "Kerala",
    description: "Wildlife sanctuary with elephant sightings",
    image: "/thekkady-periyar.png",
  },
  {
    id: 11,
    name: "Varkala Beach Cliffs",
    lat: 8.7379,
    lng: 76.716,
    category: "Beach",
    state: "Kerala",
    description: "Dramatic cliffs overlooking pristine beaches",
    image: "/varkala-beach-cliffs.png",
  },
  {
    id: 12,
    name: "Wayanad Hill Station",
    lat: 11.6854,
    lng: 76.132,
    category: "Hill Station",
    state: "Kerala",
    description: "Lush green hills with waterfalls",
    image: "/wayanad-hills.png",
  },
]

interface InteractiveMapProps {
  selectedState?: string
  onLocationSelect?: (location: Location) => void
}

export default function InteractiveMap({ selectedState = "All", onLocationSelect }: InteractiveMapProps) {
  const [selectedLocation, setSelectedLocation] = useState<Location | null>(null)
  const [isFullscreen, setIsFullscreen] = useState(false)
  const [mapCenter, setMapCenter] = useState({ lat: 10.5, lng: 77.5 }) // Center of South India

  const filteredLocations = selectedState === "All" ? locations : locations.filter((loc) => loc.state === selectedState)

  // Calculate map bounds based on filtered locations
  useEffect(() => {
    if (filteredLocations.length > 0) {
      const lats = filteredLocations.map((loc) => loc.lat)
      const lngs = filteredLocations.map((loc) => loc.lng)
      const centerLat = (Math.min(...lats) + Math.max(...lats)) / 2
      const centerLng = (Math.min(...lngs) + Math.max(...lngs)) / 2
      setMapCenter({ lat: centerLat, lng: centerLng })
    }
  }, [filteredLocations])

  const handleLocationClick = (location: Location) => {
    setSelectedLocation(location)
    onLocationSelect?.(location)
  }

  const getLocationColor = (category: string) => {
    const colors = {
      Temple: "#f59e0b",
      "Hill Station": "#10b981",
      Heritage: "#8b5cf6",
      Beach: "#06b6d4",
      Backwaters: "#3b82f6",
      Wildlife: "#84cc16",
      Lake: "#06b6d4",
    }
    return colors[category as keyof typeof colors] || "#6b7280"
  }

  return (
    <div className={`relative ${isFullscreen ? "fixed inset-0 z-50 bg-background" : "h-96"}`}>
      <Card className="h-full">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-lg font-[family-name:var(--font-space-grotesk)]">
            Interactive Map - {selectedState === "All" ? "South India" : selectedState}
          </CardTitle>
          <Button variant="outline" size="sm" onClick={() => setIsFullscreen(!isFullscreen)}>
            {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
          </Button>
        </CardHeader>
        <CardContent className="p-0 h-full">
          <div className="relative w-full h-full bg-gradient-to-br from-blue-50 to-green-50 overflow-hidden">
            {/* SVG Map Container */}
            <svg viewBox="0 0 800 600" className="w-full h-full" style={{ minHeight: isFullscreen ? "80vh" : "300px" }}>
              {/* Map Background */}
              <rect width="800" height="600" fill="url(#mapGradient)" />

              {/* Gradient Definition */}
              <defs>
                <linearGradient id="mapGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#e0f2fe" />
                  <stop offset="50%" stopColor="#f0fdf4" />
                  <stop offset="100%" stopColor="#fef3c7" />
                </linearGradient>
              </defs>

              {/* State Boundaries (Simplified) */}
              <g stroke="#94a3b8" strokeWidth="2" fill="none" opacity="0.3">
                {/* Tamil Nadu outline */}
                <path d="M 200 200 L 400 180 L 420 300 L 380 450 L 300 480 L 200 400 Z" />
                {/* Kerala outline */}
                <path d="M 150 300 L 200 280 L 220 400 L 200 500 L 150 520 L 120 450 Z" />
              </g>

              {/* Location Markers */}
              {filteredLocations.map((location) => {
                // Convert lat/lng to SVG coordinates (simplified projection)
                const x = (location.lng - 75) * 40 + 200
                const y = 600 - (location.lat - 8) * 60 - 100

                return (
                  <g key={location.id}>
                    {/* Location Pin */}
                    <circle
                      cx={x}
                      cy={y}
                      r={selectedLocation?.id === location.id ? "12" : "8"}
                      fill={getLocationColor(location.category)}
                      stroke="white"
                      strokeWidth="2"
                      className="cursor-pointer hover:r-10 transition-all duration-200"
                      onClick={() => handleLocationClick(location)}
                    />

                    {/* Location Icon */}
                    <text
                      x={x}
                      y={y + 1}
                      textAnchor="middle"
                      fontSize="8"
                      fill="white"
                      className="pointer-events-none font-bold"
                    >
                      📍
                    </text>

                    {/* Location Label */}
                    <text
                      x={x}
                      y={y - 15}
                      textAnchor="middle"
                      fontSize="10"
                      fill="#374151"
                      className="font-medium pointer-events-none"
                    >
                      {location.name.split(",")[0]}
                    </text>
                  </g>
                )
              })}

              {/* Legend */}
              <g transform="translate(20, 20)">
                <rect width="180" height="140" fill="white" stroke="#e5e7eb" strokeWidth="1" rx="8" opacity="0.95" />
                <text x="10" y="20" fontSize="12" fill="#374151" className="font-bold">
                  Legend
                </text>
                {Array.from(new Set(filteredLocations.map((loc) => loc.category))).map((category, index) => (
                  <g key={category} transform={`translate(10, ${35 + index * 15})`}>
                    <circle cx="6" cy="0" r="4" fill={getLocationColor(category)} />
                    <text x="15" y="3" fontSize="10" fill="#374151">
                      {category}
                    </text>
                  </g>
                ))}
              </g>
            </svg>

            {/* Location Details Panel */}
            {selectedLocation && (
              <div className="absolute bottom-4 left-4 right-4 md:right-auto md:w-80">
                <Card className="shadow-lg">
                  <CardContent className="p-4">
                    <div className="flex items-start space-x-3">
                      <img
                        src={selectedLocation.image || "/placeholder.svg"}
                        alt={selectedLocation.name}
                        className="w-16 h-16 rounded-lg object-cover"
                      />
                      <div className="flex-1 min-w-0">
                        <h3 className="font-semibold text-sm truncate">{selectedLocation.name}</h3>
                        <p className="text-xs text-muted-foreground mt-1 line-clamp-2">
                          {selectedLocation.description}
                        </p>
                        <div className="flex items-center justify-between mt-2">
                          <Badge variant="outline" className="text-xs">
                            {selectedLocation.category}
                          </Badge>
                          <Button size="sm" className="text-xs h-6">
                            View Details
                          </Button>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            )}

            {/* Map Controls */}
            <div className="absolute top-4 right-4 flex flex-col space-y-2">
              <Button variant="outline" size="sm" className="w-10 h-10 p-0 bg-transparent">
                <Navigation className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
