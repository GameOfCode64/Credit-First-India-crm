"use client"

import type React from "react"

import { ProtectedLayout } from "@/components/protected-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { CalendarIcon, Plus, Clock, MapPin, Users, Video } from "lucide-react"
import { useState } from "react"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

type Event = {
  id: string
  title: string
  date: string
  time: string
  duration: string
  type: "meeting" | "call" | "video" | "task"
  attendees?: string
  location?: string
  description: string
}

export default function CalendarPage() {
  const [events, setEvents] = useState<Event[]>([
    {
      id: "1",
      title: "Client Meeting - Acme Corp",
      date: "2025-03-10",
      time: "10:00 AM",
      duration: "1 hour",
      type: "meeting",
      attendees: "John Smith, Sarah Johnson",
      location: "Conference Room A",
      description: "Discuss loan application and terms",
    },
    {
      id: "2",
      title: "Follow-up Call - Tech Startup",
      date: "2025-03-10",
      time: "2:00 PM",
      duration: "30 mins",
      type: "call",
      attendees: "Mike Wilson",
      description: "Check on documentation status",
    },
    {
      id: "3",
      title: "Video Conference - Green Energy",
      date: "2025-03-11",
      time: "11:00 AM",
      duration: "45 mins",
      type: "video",
      attendees: "Emily Brown, Team",
      description: "Quarterly review meeting",
    },
    {
      id: "4",
      title: "Submit Weekly Report",
      date: "2025-03-11",
      time: "5:00 PM",
      duration: "1 hour",
      type: "task",
      description: "Prepare and submit weekly performance report",
    },
  ])

  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)
  const [selectedDate, setSelectedDate] = useState("2025-03-10")

  const handleAddEvent = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const formData = new FormData(e.currentTarget)
    const newEvent: Event = {
      id: Date.now().toString(),
      title: formData.get("title") as string,
      date: formData.get("date") as string,
      time: formData.get("time") as string,
      duration: formData.get("duration") as string,
      type: formData.get("type") as Event["type"],
      attendees: formData.get("attendees") as string,
      location: formData.get("location") as string,
      description: formData.get("description") as string,
    }
    setEvents([...events, newEvent])
    setIsAddDialogOpen(false)
  }

  const getEventIcon = (type: Event["type"]) => {
    switch (type) {
      case "meeting":
        return <Users className="h-4 w-4" />
      case "call":
        return <Clock className="h-4 w-4" />
      case "video":
        return <Video className="h-4 w-4" />
      case "task":
        return <CalendarIcon className="h-4 w-4" />
    }
  }

  const getEventColor = (type: Event["type"]) => {
    switch (type) {
      case "meeting":
        return "bg-blue-100 text-blue-700 border-blue-200"
      case "call":
        return "bg-green-100 text-green-700 border-green-200"
      case "video":
        return "bg-purple-100 text-purple-700 border-purple-200"
      case "task":
        return "bg-orange-100 text-orange-700 border-orange-200"
    }
  }

  const dates = ["2025-03-10", "2025-03-11", "2025-03-12", "2025-03-13", "2025-03-14"]

  return (
    <ProtectedLayout allowedRoles={["employee"]} title="Calendar">
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-3xl font-bold tracking-tight">Calendar</h2>
            <p className="text-muted-foreground">Manage your appointments and schedule</p>
          </div>
          <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
            <DialogTrigger asChild>
              <Button>
                <Plus className="h-4 w-4 mr-2" />
                Add Event
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Add New Event</DialogTitle>
                <DialogDescription>Schedule a new meeting, call, or task</DialogDescription>
              </DialogHeader>
              <form onSubmit={handleAddEvent} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="title">Event Title</Label>
                  <Input id="title" name="title" placeholder="Client Meeting" required />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="date">Date</Label>
                    <Input id="date" name="date" type="date" required />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="time">Time</Label>
                    <Input id="time" name="time" type="time" required />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="duration">Duration</Label>
                    <Input id="duration" name="duration" placeholder="1 hour" required />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="type">Type</Label>
                    <Select name="type" required>
                      <SelectTrigger>
                        <SelectValue placeholder="Select type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="meeting">Meeting</SelectItem>
                        <SelectItem value="call">Call</SelectItem>
                        <SelectItem value="video">Video Conference</SelectItem>
                        <SelectItem value="task">Task</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="attendees">Attendees</Label>
                  <Input id="attendees" name="attendees" placeholder="John Smith, Sarah Johnson" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="location">Location</Label>
                  <Input id="location" name="location" placeholder="Conference Room A" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="description">Description</Label>
                  <Textarea id="description" name="description" placeholder="Meeting agenda and notes" required />
                </div>
                <Button type="submit" className="w-full">
                  Add Event
                </Button>
              </form>
            </DialogContent>
          </Dialog>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          <Card>
            <CardHeader>
              <CardTitle className="text-sm font-medium">Today's Events</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">{events.filter((e) => e.date === "2025-03-10").length}</div>
              <p className="text-xs text-muted-foreground mt-1">Scheduled for today</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle className="text-sm font-medium">This Week</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">{events.length}</div>
              <p className="text-xs text-muted-foreground mt-1">Total events</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle className="text-sm font-medium">Upcoming</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">{events.filter((e) => e.type === "meeting").length}</div>
              <p className="text-xs text-muted-foreground mt-1">Client meetings</p>
            </CardContent>
          </Card>
        </div>

        <div className="grid gap-6">
          {dates.map((date) => {
            const dayEvents = events.filter((e) => e.date === date)
            if (dayEvents.length === 0) return null

            return (
              <Card key={date}>
                <CardHeader>
                  <CardTitle className="text-lg">
                    {new Date(date).toLocaleDateString("en-US", {
                      weekday: "long",
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                    })}
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  {dayEvents.map((event) => (
                    <div key={event.id} className={`p-4 rounded-lg border ${getEventColor(event.type)}`}>
                      <div className="flex items-start justify-between">
                        <div className="flex items-start gap-3 flex-1">
                          <div className="mt-1">{getEventIcon(event.type)}</div>
                          <div className="flex-1 space-y-1">
                            <h4 className="font-semibold">{event.title}</h4>
                            <div className="flex items-center gap-4 text-sm">
                              <div className="flex items-center gap-1">
                                <Clock className="h-3 w-3" />
                                <span>
                                  {event.time} ({event.duration})
                                </span>
                              </div>
                              {event.location && (
                                <div className="flex items-center gap-1">
                                  <MapPin className="h-3 w-3" />
                                  <span>{event.location}</span>
                                </div>
                              )}
                            </div>
                            {event.attendees && (
                              <div className="flex items-center gap-1 text-sm">
                                <Users className="h-3 w-3" />
                                <span>{event.attendees}</span>
                              </div>
                            )}
                            <p className="text-sm mt-2">{event.description}</p>
                          </div>
                        </div>
                        <Badge variant="outline" className="capitalize">
                          {event.type}
                        </Badge>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>
    </ProtectedLayout>
  )
}
