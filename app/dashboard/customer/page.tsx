"use client"

import { Label } from "@/components/ui/label"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { MapPin, Calendar, Bus, Bed, User, Settings, Heart, Star, Download } from "lucide-react"
import Link from "next/link"

// Mock customer data
const customerData = {
  name: "Rajesh Kumar",
  email: "rajesh@email.com",
  phone: "+91 98765 43210",
  memberSince: "August 2023",
  totalTrips: 5,
  loyaltyPoints: 2280,
}

const upcomingTrips = [
  {
    id: 1,
    destination: "Kerala Backwaters",
    startDate: "2024-02-15",
    endDate: "2024-02-18",
    status: "confirmed",
    bookings: ["Hotel", "Bus", "Activities"],
  },
  {
    id: 2,
    destination: "Ooty Hill Station",
    startDate: "2024-03-10",
    endDate: "2024-03-13",
    status: "pending",
    bookings: ["Hotel", "Bus"],
  },
]

const pastTrips = [
  {
    id: 3,
    destination: "Madurai Temple Tour",
    startDate: "2023-12-05",
    endDate: "2023-12-07",
    status: "completed",
    rating: 5,
  },
  {
    id: 4,
    destination: "Chennai City Break",
    startDate: "2023-10-20",
    endDate: "2023-10-22",
    status: "completed",
    rating: 4,
  },
]

const savedPlaces = [
  { id: 1, name: "Munnar Tea Gardens", state: "Kerala", image: "/munnar-tea-plantations.png" },
  { id: 2, name: "Mahabalipuram Shore Temple", state: "Tamil Nadu", image: "/mahabalipuram-shore-temple.png" },
  { id: 3, name: "Varkala Beach Cliffs", state: "Kerala", image: "/varkala-beach-cliffs.png" },
]

export default function CustomerDashboard() {
  const [activeTab, setActiveTab] = useState("overview")

  const getStatusColor = (status: string) => {
    switch (status) {
      case "confirmed":
        return "bg-green-100 text-green-800"
      case "pending":
        return "bg-yellow-100 text-yellow-800"
      case "completed":
        return "bg-blue-100 text-blue-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Customer Header */}
      <header className="bg-card border-b sticky top-0 z-10">
        <div className="max-w-6xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link href="/" className="text-2xl font-bold text-primary font-[family-name:var(--font-space-grotesk)]">
              South India Travel
            </Link>
            <div className="flex items-center space-x-4">
              <div className="text-right">
                <p className="font-medium">{customerData.name}</p>
                <p className="text-sm text-muted-foreground">{customerData.loyaltyPoints} points</p>
              </div>
              <Button variant="outline" size="sm">
                <Settings className="w-4 h-4 mr-2" />
                Settings
              </Button>
              <Link href="/auth/customer">
                <Button variant="outline" size="sm">
                  Logout
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-6xl mx-auto px-4 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2 font-[family-name:var(--font-space-grotesk)]">
            Welcome back, {customerData.name}!
          </h1>
          <p className="text-muted-foreground">Plan your next South India adventure</p>
        </div>

        {/* Quick Stats */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Trips</CardTitle>
              <MapPin className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{customerData.totalTrips}</div>
              <p className="text-xs text-muted-foreground">Member since {customerData.memberSince}</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Loyalty Points</CardTitle>
              <Star className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{customerData.loyaltyPoints}</div>
              <p className="text-xs text-muted-foreground">Redeem for discounts</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Saved Places</CardTitle>
              <Heart className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{savedPlaces.length}</div>
              <p className="text-xs text-muted-foreground">Wishlist destinations</p>
            </CardContent>
          </Card>
        </div>

        {/* Main Content Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="trips">My Trips</TabsTrigger>
            <TabsTrigger value="bookings">Bookings</TabsTrigger>
            <TabsTrigger value="profile">Profile</TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-6">
            <div className="grid lg:grid-cols-2 gap-6">
              {/* Upcoming Trips */}
              <Card>
                <CardHeader>
                  <CardTitle>Upcoming Trips</CardTitle>
                  <CardDescription>Your planned adventures</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {upcomingTrips.map((trip) => (
                      <div key={trip.id} className="flex items-center justify-between p-3 border rounded-lg">
                        <div>
                          <p className="font-medium">{trip.destination}</p>
                          <p className="text-sm text-muted-foreground">
                            {trip.startDate} to {trip.endDate}
                          </p>
                          <div className="flex space-x-1 mt-2">
                            {trip.bookings.map((booking) => (
                              <Badge key={booking} variant="outline" className="text-xs">
                                {booking}
                              </Badge>
                            ))}
                          </div>
                        </div>
                        <div className="text-right">
                          <Badge className={`text-xs ${getStatusColor(trip.status)}`}>{trip.status}</Badge>
                        </div>
                      </div>
                    ))}
                  </div>
                  <Link href="/trips">
                    <Button className="w-full mt-4 travel-gradient text-white border-0">Plan New Trip</Button>
                  </Link>
                </CardContent>
              </Card>

              {/* Saved Places */}
              <Card>
                <CardHeader>
                  <CardTitle>Saved Places</CardTitle>
                  <CardDescription>Your wishlist destinations</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {savedPlaces.map((place) => (
                      <div key={place.id} className="flex items-center space-x-3 p-3 border rounded-lg">
                        <img
                          src={place.image || "/placeholder.svg"}
                          alt={place.name}
                          className="w-12 h-12 rounded object-cover"
                        />
                        <div className="flex-1">
                          <p className="font-medium">{place.name}</p>
                          <p className="text-sm text-muted-foreground">{place.state}</p>
                        </div>
                        <Button variant="outline" size="sm">
                          <Heart className="w-4 h-4 fill-red-500 text-red-500" />
                        </Button>
                      </div>
                    ))}
                  </div>
                  <Link href="/places">
                    <Button variant="outline" className="w-full mt-4 bg-transparent">
                      Explore More Places
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            </div>

            {/* Quick Actions */}
            <div className="grid md:grid-cols-4 gap-4">
              <Link href="/buses">
                <Card className="cursor-pointer hover:shadow-md transition-shadow">
                  <CardContent className="p-4 text-center">
                    <Bus className="w-8 h-8 mx-auto text-primary mb-2" />
                    <p className="font-medium">Book Bus</p>
                  </CardContent>
                </Card>
              </Link>

              <Link href="/rooms">
                <Card className="cursor-pointer hover:shadow-md transition-shadow">
                  <CardContent className="p-4 text-center">
                    <Bed className="w-8 h-8 mx-auto text-secondary mb-2" />
                    <p className="font-medium">Book Hotel</p>
                  </CardContent>
                </Card>
              </Link>

              <Link href="/trips">
                <Card className="cursor-pointer hover:shadow-md transition-shadow">
                  <CardContent className="p-4 text-center">
                    <Calendar className="w-8 h-8 mx-auto text-primary mb-2" />
                    <p className="font-medium">Plan Trip</p>
                  </CardContent>
                </Card>
              </Link>

              <Link href="/places">
                <Card className="cursor-pointer hover:shadow-md transition-shadow">
                  <CardContent className="p-4 text-center">
                    <MapPin className="w-8 h-8 mx-auto text-secondary mb-2" />
                    <p className="font-medium">Explore Places</p>
                  </CardContent>
                </Card>
              </Link>
            </div>
          </TabsContent>

          {/* Trips Tab */}
          <TabsContent value="trips" className="space-y-6">
            <div className="grid lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Upcoming Trips</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {upcomingTrips.map((trip) => (
                      <div key={trip.id} className="p-4 border rounded-lg">
                        <div className="flex justify-between items-start mb-3">
                          <h4 className="font-semibold">{trip.destination}</h4>
                          <Badge className={`${getStatusColor(trip.status)}`}>{trip.status}</Badge>
                        </div>
                        <p className="text-sm text-muted-foreground mb-2">
                          {trip.startDate} to {trip.endDate}
                        </p>
                        <div className="flex space-x-2 mt-3">
                          <Button size="sm" variant="outline">
                            View Details
                          </Button>
                          <Button size="sm" variant="outline">
                            <Download className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Past Trips</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {pastTrips.map((trip) => (
                      <div key={trip.id} className="p-4 border rounded-lg">
                        <div className="flex justify-between items-start mb-3">
                          <h4 className="font-semibold">{trip.destination}</h4>
                          <div className="flex items-center space-x-1">
                            {[...Array(trip.rating)].map((_, i) => (
                              <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                            ))}
                          </div>
                        </div>
                        <p className="text-sm text-muted-foreground mb-2">
                          {trip.startDate} to {trip.endDate}
                        </p>
                        <div className="flex space-x-2 mt-3">
                          <Button size="sm" variant="outline">
                            View Details
                          </Button>
                          <Button size="sm" variant="outline">
                            Book Again
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Bookings Tab */}
          <TabsContent value="bookings" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Recent Bookings</CardTitle>
                <CardDescription>All your travel bookings in one place</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-center py-8">
                  <Calendar className="w-12 h-12 mx-auto text-muted-foreground mb-4" />
                  <p className="text-muted-foreground">Your booking history will appear here</p>
                  <Button className="mt-4 travel-gradient text-white border-0">Make Your First Booking</Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Profile Tab */}
          <TabsContent value="profile" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Profile Information</CardTitle>
                <CardDescription>Manage your account details</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <Label className="text-sm font-medium">Full Name</Label>
                    <p className="text-sm text-muted-foreground mt-1">{customerData.name}</p>
                  </div>
                  <div>
                    <Label className="text-sm font-medium">Email</Label>
                    <p className="text-sm text-muted-foreground mt-1">{customerData.email}</p>
                  </div>
                  <div>
                    <Label className="text-sm font-medium">Phone</Label>
                    <p className="text-sm text-muted-foreground mt-1">{customerData.phone}</p>
                  </div>
                  <div>
                    <Label className="text-sm font-medium">Member Since</Label>
                    <p className="text-sm text-muted-foreground mt-1">{customerData.memberSince}</p>
                  </div>
                </div>
                <Button className="travel-gradient text-white border-0">
                  <User className="w-4 h-4 mr-2" />
                  Edit Profile
                </Button>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
