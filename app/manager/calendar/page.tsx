"use client"

import { ProtectedLayout } from "@/components/protected-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Plus, Video, Users, CalendarIcon } from "lucide-react"
import { useState } from "react"

export default function ManagerCalendar() {
  const [meetings] = useState([
    {
      id: 1,
      title: "Team Standup",
      time: "09:00 AM",
      duration: "30 min",
      type: "team",
      attendees: ["Sarah J.", "Mike W.", "Lisa A."],
      status: "upcoming",
    },
    {
      id: 2,
      title: "Client Presentation",
      time: "11:00 AM",
      duration: "1 hour",
      type: "client",
      attendees: ["ABC Corp", "Sarah J."],
      status: "upcoming",
    },
    {
      id: 3,
      title: "Performance Review",
      time: "02:00 PM",
      duration: "45 min",
      type: "one-on-one",
      attendees: ["Mike W."],
      status: "upcoming",
    },
    {
      id: 4,
      title: "Strategy Planning",
      time: "04:00 PM",
      duration: "1.5 hours",
      type: "team",
      attendees: ["All Team"],
      status: "upcoming",
    },
  ])

  const getTypeColor = (type: string) => {
    switch (type) {
      case "team":
        return "bg-blue-100 text-blue-700"
      case "client":
        return "bg-green-100 text-green-700"
      case "one-on-one":
        return "bg-purple-100 text-purple-700"
      default:
        return "bg-gray-100 text-gray-700"
    }
  }

  return (
    <ProtectedLayout allowedRoles={["manager"]} title="Calendar">
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-3xl font-bold tracking-tight">Team Calendar</h2>
            <p className="text-muted-foreground">Manage meetings and schedules</p>
          </div>
          <Button>
            <Plus className="h-4 w-4 mr-2" />
            Schedule Meeting
          </Button>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>Today's Schedule</CardTitle>
              <CardDescription>Wednesday, June 15, 2024</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {meetings.map((meeting) => (
                <div
                  key={meeting.id}
                  className="flex items-start gap-4 p-4 rounded-lg border hover:bg-accent transition-colors"
                >
                  <div className="flex flex-col items-center gap-1 min-w-[60px]">
                    <span className="text-sm font-semibold">{meeting.time}</span>
                    <span className="text-xs text-muted-foreground">{meeting.duration}</span>
                  </div>
                  <div className="flex-1 space-y-2">
                    <div className="flex items-center justify-between">
                      <h4 className="font-semibold">{meeting.title}</h4>
                      <Badge className={getTypeColor(meeting.type)} variant="secondary">
                        {meeting.type}
                      </Badge>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Users className="h-3 w-3" />
                      <span>{meeting.attendees.join(", ")}</span>
                    </div>
                    <Button size="sm" variant="outline" className="w-full bg-transparent">
                      <Video className="h-3 w-3 mr-2" />
                      Join Meeting
                    </Button>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Quick Stats</CardTitle>
              <CardDescription>This week's overview</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between p-4 rounded-lg bg-blue-50">
                <div className="flex items-center gap-3">
                  <CalendarIcon className="h-5 w-5 text-blue-600" />
                  <div>
                    <p className="text-sm font-medium">Total Meetings</p>
                    <p className="text-2xl font-bold text-blue-600">18</p>
                  </div>
                </div>
              </div>
              <div className="flex items-center justify-between p-4 rounded-lg bg-green-50">
                <div className="flex items-center gap-3">
                  <Users className="h-5 w-5 text-green-600" />
                  <div>
                    <p className="text-sm font-medium">Team Meetings</p>
                    <p className="text-2xl font-bold text-green-600">12</p>
                  </div>
                </div>
              </div>
              <div className="flex items-center justify-between p-4 rounded-lg bg-purple-50">
                <div className="flex items-center gap-3">
                  <Video className="h-5 w-5 text-purple-600" />
                  <div>
                    <p className="text-sm font-medium">Client Calls</p>
                    <p className="text-2xl font-bold text-purple-600">6</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </ProtectedLayout>
  )
}
