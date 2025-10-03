"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Calendar } from "@/components/ui/calendar"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { CalendarIcon, MapPin, Clock, Trash2 } from "lucide-react"
import Link from "next/link"
import { format, addDays, differenceInDays } from "date-fns"
import { cn } from "@/lib/utils"

const destinations = [
  {
    id: 1,
    name: "Meenakshi Temple, Madurai",
    state: "Tamil Nadu",
    duration: "4-6 hours",
    image: "/meenakshi-temple-madurai.png",
  },
  { id: 2, name: "Ooty Hill Station", state: "Tamil Nadu", duration: "2-3 days", image: "/ooty-tea-gardens.png" },
  {
    id: 3,
    name: "Alleppey Backwaters",
    state: "Kerala",
    duration: "1-2 days",
    image: "/kerala-backwaters-alleppey-houseboat.png",
  },
  {
    id: 4,
    name: "Munnar Tea Plantations",
    state: "Kerala",
    duration: "2-3 days",
    image: "/munnar-tea-plantations.png",
  },
  {
    id: 5,
    name: "Kochi Chinese Fishing Nets",
    state: "Kerala",
    duration: "1-2 days",
    image: "/kochi-chinese-nets.png",
  },
  {
    id: 6,
    name: "Mahabalipuram Shore Temple",
    state: "Tamil Nadu",
    duration: "3-4 hours",
    image: "/mahabalipuram-shore-temple.png",
  },
]

const activities = [
  "Temple Visit",
  "Sightseeing",
  "Photography",
  "Boating",
  "Trekking",
  "Shopping",
  "Local Cuisine",
  "Cultural Show",
  "Wildlife Safari",
  "Beach Activities",
]

interface TripDay {
  date: Date
  destinations: (typeof destinations)[0][]
  activities: string[]
  notes: string
}

export default function TripPlanning() {
  const [tripName, setTripName] = useState("")
  const [startDate, setStartDate] = useState<Date>()
  const [endDate, setEndDate] = useState<Date>()
  const [travelers, setTravelers] = useState("2")
  const [tripDays, setTripDays] = useState<TripDay[]>([])
  const [currentStep, setCurrentStep] = useState(1)

  const generateTripDays = () => {
    if (!startDate || !endDate) return

    const days = differenceInDays(endDate, startDate) + 1
    const newTripDays: TripDay[] = []

    for (let i = 0; i < days; i++) {
      newTripDays.push({
        date: addDays(startDate, i),
        destinations: [],
        activities: [],
        notes: "",
      })
    }

    setTripDays(newTripDays)
    setCurrentStep(2)
  }

  const addDestinationToDay = (dayIndex: number, destination: (typeof destinations)[0]) => {
    const updatedDays = [...tripDays]
    if (!updatedDays[dayIndex].destinations.find((d) => d.id === destination.id)) {
      updatedDays[dayIndex].destinations.push(destination)
      setTripDays(updatedDays)
    }
  }

  const removeDestinationFromDay = (dayIndex: number, destinationId: number) => {
    const updatedDays = [...tripDays]
    updatedDays[dayIndex].destinations = updatedDays[dayIndex].destinations.filter((d) => d.id !== destinationId)
    setTripDays(updatedDays)
  }

  const addActivityToDay = (dayIndex: number, activity: string) => {
    const updatedDays = [...tripDays]
    if (!updatedDays[dayIndex].activities.includes(activity)) {
      updatedDays[dayIndex].activities.push(activity)
      setTripDays(updatedDays)
    }
  }

  const removeActivityFromDay = (dayIndex: number, activity: string) => {
    const updatedDays = [...tripDays]
    updatedDays[dayIndex].activities = updatedDays[dayIndex].activities.filter((a) => a !== activity)
    setTripDays(updatedDays)
  }

  const updateDayNotes = (dayIndex: number, notes: string) => {
    const updatedDays = [...tripDays]
    updatedDays[dayIndex].notes = notes
    setTripDays(updatedDays)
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
              <Link href="/trips" className="text-primary font-medium">
                Trips
              </Link>
              <Link href="/rooms" className="text-muted-foreground hover:text-primary">
                Hotels
              </Link>
            </nav>
          </div>
        </div>
      </header>

      <div className="max-w-6xl mx-auto px-4 py-8">
        {/* Step 1: Trip Basic Info */}
        {currentStep === 1 && (
          <div className="max-w-2xl mx-auto">
            <div className="text-center mb-8">
              <h1 className="text-4xl font-bold mb-4 font-[family-name:var(--font-space-grotesk)]">
                Plan Your Perfect Trip
              </h1>
              <p className="text-xl text-muted-foreground">
                Create a detailed itinerary for your South India adventure
              </p>
            </div>

            <Card className="shadow-xl">
              <CardHeader>
                <CardTitle>Trip Details</CardTitle>
                <CardDescription>Let's start with the basics of your trip</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="trip-name">Trip Name</Label>
                  <Input
                    id="trip-name"
                    placeholder="e.g., South India Cultural Tour"
                    value={tripName}
                    onChange={(e) => setTripName(e.target.value)}
                  />
                </div>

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
                  <Label htmlFor="travelers">Number of Travelers</Label>
                  <Select value={travelers} onValueChange={setTravelers}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {[1, 2, 3, 4, 5, 6, 7, 8].map((num) => (
                        <SelectItem key={num} value={num.toString()}>
                          {num} {num === 1 ? "Traveler" : "Travelers"}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <Button
                  onClick={generateTripDays}
                  className="w-full travel-gradient text-white border-0"
                  disabled={!tripName || !startDate || !endDate}
                >
                  Create Itinerary
                </Button>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Step 2: Day-by-Day Planning */}
        {currentStep === 2 && (
          <div>
            <div className="flex items-center justify-between mb-8">
              <div>
                <h1 className="text-3xl font-bold font-[family-name:var(--font-space-grotesk)]">{tripName}</h1>
                <p className="text-muted-foreground">
                  {startDate &&
                    endDate &&
                    `${format(startDate, "MMM dd")} - ${format(endDate, "MMM dd, yyyy")} • ${travelers} travelers`}
                </p>
              </div>
              <div className="flex space-x-4">
                <Button variant="outline" onClick={() => setCurrentStep(1)}>
                  Edit Details
                </Button>
                <Button onClick={() => setCurrentStep(3)} className="travel-gradient text-white border-0">
                  Review Trip
                </Button>
              </div>
            </div>

            <div className="grid lg:grid-cols-3 gap-8">
              {/* Available Destinations */}
              <div className="lg:col-span-1">
                <Card className="sticky top-24">
                  <CardHeader>
                    <CardTitle>Available Destinations</CardTitle>
                    <CardDescription>Drag or click to add to your itinerary</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    {destinations.map((destination) => (
                      <Card key={destination.id} className="cursor-pointer hover:shadow-md transition-shadow">
                        <CardContent className="p-3">
                          <div className="flex items-center space-x-3">
                            <img
                              src={destination.image || "/placeholder.svg"}
                              alt={destination.name}
                              className="w-12 h-12 rounded object-cover"
                            />
                            <div className="flex-1 min-w-0">
                              <p className="font-medium text-sm truncate">{destination.name}</p>
                              <p className="text-xs text-muted-foreground">{destination.state}</p>
                              <div className="flex items-center text-xs text-muted-foreground mt-1">
                                <Clock className="w-3 h-3 mr-1" />
                                {destination.duration}
                              </div>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </CardContent>
                </Card>
              </div>

              {/* Day-by-Day Itinerary */}
              <div className="lg:col-span-2 space-y-6">
                {tripDays.map((day, dayIndex) => (
                  <Card key={dayIndex}>
                    <CardHeader>
                      <CardTitle className="flex items-center space-x-2">
                        <span>Day {dayIndex + 1}</span>
                        <Badge variant="outline">{format(day.date, "EEE, MMM dd")}</Badge>
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      {/* Destinations for this day */}
                      <div>
                        <Label className="text-sm font-medium">Destinations</Label>
                        <div className="mt-2 space-y-2">
                          {day.destinations.map((destination) => (
                            <div
                              key={destination.id}
                              className="flex items-center justify-between p-3 bg-muted rounded-lg"
                            >
                              <div className="flex items-center space-x-3">
                                <img
                                  src={destination.image || "/placeholder.svg"}
                                  alt={destination.name}
                                  className="w-10 h-10 rounded object-cover"
                                />
                                <div>
                                  <p className="font-medium text-sm">{destination.name}</p>
                                  <p className="text-xs text-muted-foreground">{destination.state}</p>
                                </div>
                              </div>
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => removeDestinationFromDay(dayIndex, destination.id)}
                              >
                                <Trash2 className="w-4 h-4" />
                              </Button>
                            </div>
                          ))}

                          <Select
                            onValueChange={(value) => {
                              const destination = destinations.find((d) => d.id === Number.parseInt(value))
                              if (destination) addDestinationToDay(dayIndex, destination)
                            }}
                          >
                            <SelectTrigger>
                              <SelectValue placeholder="Add destination" />
                            </SelectTrigger>
                            <SelectContent>
                              {destinations
                                .filter((d) => !day.destinations.find((dd) => dd.id === d.id))
                                .map((destination) => (
                                  <SelectItem key={destination.id} value={destination.id.toString()}>
                                    {destination.name}
                                  </SelectItem>
                                ))}
                            </SelectContent>
                          </Select>
                        </div>
                      </div>

                      {/* Activities for this day */}
                      <div>
                        <Label className="text-sm font-medium">Activities</Label>
                        <div className="mt-2">
                          <div className="flex flex-wrap gap-2 mb-2">
                            {day.activities.map((activity) => (
                              <Badge
                                key={activity}
                                variant="secondary"
                                className="cursor-pointer"
                                onClick={() => removeActivityFromDay(dayIndex, activity)}
                              >
                                {activity} ×
                              </Badge>
                            ))}
                          </div>
                          <Select onValueChange={(value) => addActivityToDay(dayIndex, value)}>
                            <SelectTrigger>
                              <SelectValue placeholder="Add activity" />
                            </SelectTrigger>
                            <SelectContent>
                              {activities
                                .filter((a) => !day.activities.includes(a))
                                .map((activity) => (
                                  <SelectItem key={activity} value={activity}>
                                    {activity}
                                  </SelectItem>
                                ))}
                            </SelectContent>
                          </Select>
                        </div>
                      </div>

                      {/* Notes for this day */}
                      <div>
                        <Label htmlFor={`notes-${dayIndex}`} className="text-sm font-medium">
                          Notes
                        </Label>
                        <Textarea
                          id={`notes-${dayIndex}`}
                          placeholder="Add notes for this day..."
                          value={day.notes}
                          onChange={(e) => updateDayNotes(dayIndex, e.target.value)}
                          className="mt-2"
                        />
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Step 3: Trip Summary */}
        {currentStep === 3 && (
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-8">
              <h1 className="text-3xl font-bold mb-4 font-[family-name:var(--font-space-grotesk)]">Trip Summary</h1>
              <p className="text-xl text-muted-foreground">Review your complete itinerary</p>
            </div>

            <div className="grid lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2 space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle>{tripName}</CardTitle>
                    <CardDescription>
                      {startDate &&
                        endDate &&
                        `${format(startDate, "MMM dd")} - ${format(endDate, "MMM dd, yyyy")} • ${travelers} travelers • ${tripDays.length} days`}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {tripDays.map((day, index) => (
                        <div key={index} className="border-l-2 border-primary pl-4">
                          <h4 className="font-semibold">
                            Day {index + 1} - {format(day.date, "EEE, MMM dd")}
                          </h4>
                          {day.destinations.length > 0 && (
                            <div className="mt-2">
                              <p className="text-sm font-medium text-muted-foreground">Destinations:</p>
                              <ul className="text-sm space-y-1">
                                {day.destinations.map((dest) => (
                                  <li key={dest.id} className="flex items-center space-x-2">
                                    <MapPin className="w-3 h-3 text-primary" />
                                    <span>{dest.name}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          )}
                          {day.activities.length > 0 && (
                            <div className="mt-2">
                              <p className="text-sm font-medium text-muted-foreground">Activities:</p>
                              <div className="flex flex-wrap gap-1 mt-1">
                                {day.activities.map((activity) => (
                                  <Badge key={activity} variant="outline" className="text-xs">
                                    {activity}
                                  </Badge>
                                ))}
                              </div>
                            </div>
                          )}
                          {day.notes && (
                            <div className="mt-2">
                              <p className="text-sm font-medium text-muted-foreground">Notes:</p>
                              <p className="text-sm">{day.notes}</p>
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>

              <div className="space-y-6">
                <div className="space-y-3">
                  <Button className="w-full travel-gradient text-white border-0">Save Trip</Button>
                  <Button variant="outline" className="w-full bg-transparent" onClick={() => setCurrentStep(2)}>
                    Edit Itinerary
                  </Button>
                  <Link href="/rooms" className="block">
                    <Button variant="outline" className="w-full bg-transparent">
                      Book Hotels
                    </Button>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
