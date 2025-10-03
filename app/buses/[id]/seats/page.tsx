"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ArrowLeft, User, X } from "lucide-react"
import Link from "next/link"
import { useParams } from "next/navigation"

const seatLayout = [
  // Upper deck
  [
    [1, 2, null, 3, 4],
    [5, 6, null, 7, 8],
    [9, 10, null, 11, 12],
    [13, 14, null, 15, 16],
    [17, 18, null, 19, 20],
    [21, 22, null, 23, 24],
    [25, 26, null, 27, 28],
  ],
  // Lower deck
  [
    [29, 30, null, 31, 32],
    [33, 34, null, 35, 36],
    [37, 38, null, 39, 40],
    [41, 42, null, 43, 44],
    [45, 46, null, 47, 48],
    [49, 50, null, 51, 52],
    [53, 54, null, 55, 56],
  ],
]

const bookedSeats = [3, 7, 12, 18, 25, 31, 38, 42, 49]
const seatPrices = {
  1: 1200,
  2: 1200,
  4: 1200,
  5: 1200,
  6: 1200,
  8: 1200, // Premium seats
  default: 1000, // Regular seats
}

export default function SeatSelection() {
  const params = useParams()
  const [selectedSeats, setSelectedSeats] = useState<number[]>([])
  const [currentDeck, setCurrentDeck] = useState(0) // 0 for upper, 1 for lower

  const toggleSeat = (seatNumber: number) => {
    if (bookedSeats.includes(seatNumber)) return

    setSelectedSeats((prev) =>
      prev.includes(seatNumber) ? prev.filter((seat) => seat !== seatNumber) : [...prev, seatNumber],
    )
  }

  const getSeatStatus = (seatNumber: number) => {
    if (bookedSeats.includes(seatNumber)) return "booked"
    if (selectedSeats.includes(seatNumber)) return "selected"
    return "available"
  }

  const getSeatColor = (status: string) => {
    switch (status) {
      case "booked":
        return "bg-red-500 text-white cursor-not-allowed"
      case "selected":
        return "bg-primary text-white"
      case "available":
        return "bg-muted hover:bg-muted/80 cursor-pointer"
      default:
        return "bg-muted"
    }
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-card border-b sticky top-0 z-10">
        <div className="max-w-6xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link href="/buses" className="flex items-center text-primary hover:text-primary/80">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Buses
            </Link>
            <h1 className="text-xl font-bold font-[family-name:var(--font-space-grotesk)]">Select Your Seats</h1>
          </div>
        </div>
      </header>

      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Seat Map */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle>Kerala State Transport - Volvo A/C Sleeper</CardTitle>
                  <div className="flex space-x-2">
                    <Button
                      variant={currentDeck === 0 ? "default" : "outline"}
                      size="sm"
                      onClick={() => setCurrentDeck(0)}
                      className={currentDeck === 0 ? "travel-gradient text-white border-0" : ""}
                    >
                      Upper Deck
                    </Button>
                    <Button
                      variant={currentDeck === 1 ? "default" : "outline"}
                      size="sm"
                      onClick={() => setCurrentDeck(1)}
                      className={currentDeck === 1 ? "travel-gradient text-white border-0" : ""}
                    >
                      Lower Deck
                    </Button>
                  </div>
                </div>
                <CardDescription>Chennai to Kochi • Departure: 22:30 • Arrival: 06:30</CardDescription>
              </CardHeader>
              <CardContent>
                {/* Driver Section */}
                <div className="mb-6">
                  <div className="w-16 h-8 bg-muted rounded flex items-center justify-center text-xs font-medium mb-2">
                    Driver
                  </div>
                </div>

                {/* Seat Layout */}
                <div className="space-y-2">
                  {seatLayout[currentDeck].map((row, rowIndex) => (
                    <div key={rowIndex} className="flex justify-center space-x-2">
                      {row.map((seat, seatIndex) =>
                        seat === null ? (
                          <div key={seatIndex} className="w-10 h-10" /> // Aisle space
                        ) : (
                          <button
                            key={seat}
                            onClick={() => toggleSeat(seat)}
                            className={`w-10 h-10 rounded text-xs font-medium transition-colors ${getSeatColor(getSeatStatus(seat))}`}
                            disabled={bookedSeats.includes(seat)}
                          >
                            {seat}
                          </button>
                        ),
                      )}
                    </div>
                  ))}
                </div>

                {/* Legend */}
                <div className="flex justify-center space-x-6 mt-6 text-sm">
                  <div className="flex items-center space-x-2">
                    <div className="w-4 h-4 bg-muted rounded"></div>
                    <span>Available</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-4 h-4 bg-primary rounded"></div>
                    <span>Selected</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-4 h-4 bg-red-500 rounded"></div>
                    <span>Booked</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Booking Summary */}
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Booking Summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {selectedSeats.length > 0 ? (
                  <>
                    <div>
                      <h4 className="font-medium mb-2">Selected Seats</h4>
                      <div className="flex flex-wrap gap-2">
                        {selectedSeats.map((seat) => (
                          <Badge key={seat} className="bg-primary text-white">
                            Seat {seat}
                            <button
                              onClick={() => toggleSeat(seat)}
                              className="ml-2 hover:bg-white/20 rounded-full p-0.5"
                            >
                              <X className="w-3 h-3" />
                            </button>
                          </Badge>
                        ))}
                      </div>
                    </div>

                    <Button className="w-full travel-gradient text-white border-0">Confirm Selection</Button>
                  </>
                ) : (
                  <div className="text-center py-8">
                    <User className="w-12 h-12 mx-auto text-muted-foreground mb-4" />
                    <p className="text-muted-foreground">Select seats to continue with booking</p>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Boarding Points */}
            <Card>
              <CardHeader>
                <CardTitle>Boarding Points</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3 text-sm">
                  <div>
                    <p className="font-medium">Chennai Central Bus Stand</p>
                    <p className="text-muted-foreground">22:30 PM</p>
                  </div>
                  <div>
                    <p className="font-medium">Chennai Airport</p>
                    <p className="text-muted-foreground">23:00 PM</p>
                  </div>
                  <div>
                    <p className="font-medium">Tambaram</p>
                    <p className="text-muted-foreground">23:30 PM</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
