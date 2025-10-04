"use client"

import { ProtectedLayout } from "@/components/protected-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Plus, Megaphone, Calendar, Users } from "lucide-react"
import { useState } from "react"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"

export default function AdminAnnouncements() {
  const [announcements] = useState([
    {
      id: 1,
      title: "Q2 Results Announcement",
      message: "We're excited to share that we've exceeded our Q2 targets by 23%! Great work team!",
      date: "2024-06-15",
      author: "Admin",
      audience: "All Users",
      priority: "high",
    },
    {
      id: 2,
      title: "New Feature Release",
      message: "The AI Assistant feature is now live for all employees. Check it out in your dashboard!",
      date: "2024-06-14",
      author: "Admin",
      audience: "Employees",
      priority: "medium",
    },
    {
      id: 3,
      title: "System Maintenance",
      message: "Scheduled maintenance on Sunday, June 18th from 2 AM to 4 AM EST.",
      date: "2024-06-13",
      author: "Admin",
      audience: "All Users",
      priority: "low",
    },
  ])

  const getPriorityBadge = (priority: string) => {
    switch (priority) {
      case "high":
        return <Badge className="bg-red-100 text-red-700">High Priority</Badge>
      case "medium":
        return <Badge className="bg-yellow-100 text-yellow-700">Medium Priority</Badge>
      case "low":
        return <Badge className="bg-blue-100 text-blue-700">Low Priority</Badge>
      default:
        return <Badge variant="secondary">{priority}</Badge>
    }
  }

  return (
    <ProtectedLayout allowedRoles={["admin"]} title="Announcements">
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-3xl font-bold tracking-tight">Company Announcements</h2>
            <p className="text-muted-foreground">Broadcast messages to your team</p>
          </div>
          <Dialog>
            <DialogTrigger asChild>
              <Button>
                <Plus className="h-4 w-4 mr-2" />
                New Announcement
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[600px]">
              <DialogHeader>
                <DialogTitle>Create Announcement</DialogTitle>
                <DialogDescription>Send a message to your team members</DialogDescription>
              </DialogHeader>
              <div className="space-y-4 py-4">
                <div className="space-y-2">
                  <Label htmlFor="title">Title</Label>
                  <Input id="title" placeholder="Enter announcement title" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="message">Message</Label>
                  <Textarea id="message" placeholder="Enter your message" rows={5} />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="audience">Audience</Label>
                    <Input id="audience" placeholder="All Users" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="priority">Priority</Label>
                    <Input id="priority" placeholder="Medium" />
                  </div>
                </div>
                <Button className="w-full">
                  <Megaphone className="h-4 w-4 mr-2" />
                  Publish Announcement
                </Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>

        <div className="space-y-4">
          {announcements.map((announcement) => (
            <Card key={announcement.id}>
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="space-y-1">
                    <CardTitle className="flex items-center gap-2">
                      <Megaphone className="h-5 w-5" />
                      {announcement.title}
                    </CardTitle>
                    <CardDescription className="flex items-center gap-4">
                      <span className="flex items-center gap-1">
                        <Calendar className="h-3 w-3" />
                        {announcement.date}
                      </span>
                      <span className="flex items-center gap-1">
                        <Users className="h-3 w-3" />
                        {announcement.audience}
                      </span>
                    </CardDescription>
                  </div>
                  {getPriorityBadge(announcement.priority)}
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">{announcement.message}</p>
                <div className="flex items-center gap-2 mt-4">
                  <Button variant="outline" size="sm">
                    Edit
                  </Button>
                  <Button variant="outline" size="sm">
                    Delete
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </ProtectedLayout>
  )
}
