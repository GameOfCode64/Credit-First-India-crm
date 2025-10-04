"use client"

import type React from "react"

import { ProtectedLayout } from "@/components/protected-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Phone, PhoneIncoming, PhoneOutgoing, PhoneMissed, Plus, Clock } from "lucide-react"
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

type CallLog = {
  id: string
  contact: string
  company: string
  phone: string
  type: "incoming" | "outgoing" | "missed"
  duration: string
  date: string
  time: string
  notes: string
  outcome: "successful" | "voicemail" | "no-answer" | "callback"
}

export default function CallsPage() {
  const [calls, setCalls] = useState<CallLog[]>([
    {
      id: "1",
      contact: "John Smith",
      company: "Acme Corp",
      phone: "+1 234-567-8900",
      type: "outgoing",
      duration: "12:34",
      date: "2025-03-10",
      time: "10:30 AM",
      notes: "Discussed loan application. Customer interested in 5-year term.",
      outcome: "successful",
    },
    {
      id: "2",
      contact: "Sarah Johnson",
      company: "Tech Startup Inc",
      phone: "+1 234-567-8901",
      type: "incoming",
      duration: "8:15",
      date: "2025-03-10",
      time: "2:15 PM",
      notes: "Follow-up on documentation. Requested additional information.",
      outcome: "successful",
    },
    {
      id: "3",
      contact: "Mike Wilson",
      company: "Green Energy Co",
      phone: "+1 234-567-8902",
      type: "missed",
      duration: "0:00",
      date: "2025-03-09",
      time: "4:45 PM",
      notes: "Missed call - need to call back",
      outcome: "callback",
    },
    {
      id: "4",
      contact: "Emily Brown",
      company: "Fashion Retail",
      phone: "+1 234-567-8903",
      type: "outgoing",
      duration: "0:45",
      date: "2025-03-09",
      time: "11:20 AM",
      notes: "Left voicemail about proposal",
      outcome: "voicemail",
    },
  ])

  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)

  const handleAddCall = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const formData = new FormData(e.currentTarget)
    const newCall: CallLog = {
      id: Date.now().toString(),
      contact: formData.get("contact") as string,
      company: formData.get("company") as string,
      phone: formData.get("phone") as string,
      type: formData.get("type") as CallLog["type"],
      duration: formData.get("duration") as string,
      date: formData.get("date") as string,
      time: formData.get("time") as string,
      notes: formData.get("notes") as string,
      outcome: formData.get("outcome") as CallLog["outcome"],
    }
    setCalls([newCall, ...calls])
    setIsAddDialogOpen(false)
  }

  const getCallIcon = (type: CallLog["type"]) => {
    switch (type) {
      case "incoming":
        return <PhoneIncoming className="h-4 w-4 text-green-600" />
      case "outgoing":
        return <PhoneOutgoing className="h-4 w-4 text-blue-600" />
      case "missed":
        return <PhoneMissed className="h-4 w-4 text-red-600" />
    }
  }

  const getOutcomeBadge = (outcome: CallLog["outcome"]) => {
    const variants = {
      successful: "default",
      voicemail: "secondary",
      "no-answer": "outline",
      callback: "destructive",
    } as const

    return (
      <Badge variant={variants[outcome]} className="capitalize">
        {outcome.replace("-", " ")}
      </Badge>
    )
  }

  const stats = {
    total: calls.length,
    outgoing: calls.filter((c) => c.type === "outgoing").length,
    incoming: calls.filter((c) => c.type === "incoming").length,
    missed: calls.filter((c) => c.type === "missed").length,
  }

  return (
    <ProtectedLayout allowedRoles={["employee"]} title="Call Logs">
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-3xl font-bold tracking-tight">Call Logs</h2>
            <p className="text-muted-foreground">Track all your customer calls and follow-ups</p>
          </div>
          <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
            <DialogTrigger asChild>
              <Button>
                <Plus className="h-4 w-4 mr-2" />
                Log Call
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Log New Call</DialogTitle>
                <DialogDescription>Record details of your call</DialogDescription>
              </DialogHeader>
              <form onSubmit={handleAddCall} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="contact">Contact Name</Label>
                  <Input id="contact" name="contact" placeholder="John Smith" required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="company">Company</Label>
                  <Input id="company" name="company" placeholder="Acme Corp" required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone">Phone Number</Label>
                  <Input id="phone" name="phone" placeholder="+1 234-567-8900" required />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="type">Call Type</Label>
                    <Select name="type" required>
                      <SelectTrigger>
                        <SelectValue placeholder="Select type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="outgoing">Outgoing</SelectItem>
                        <SelectItem value="incoming">Incoming</SelectItem>
                        <SelectItem value="missed">Missed</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="duration">Duration</Label>
                    <Input id="duration" name="duration" placeholder="12:34" required />
                  </div>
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
                <div className="space-y-2">
                  <Label htmlFor="outcome">Outcome</Label>
                  <Select name="outcome" required>
                    <SelectTrigger>
                      <SelectValue placeholder="Select outcome" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="successful">Successful</SelectItem>
                      <SelectItem value="voicemail">Voicemail</SelectItem>
                      <SelectItem value="no-answer">No Answer</SelectItem>
                      <SelectItem value="callback">Needs Callback</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="notes">Call Notes</Label>
                  <Textarea id="notes" name="notes" placeholder="Summary of the call..." required />
                </div>
                <Button type="submit" className="w-full">
                  Log Call
                </Button>
              </form>
            </DialogContent>
          </Dialog>
        </div>

        <div className="grid gap-4 md:grid-cols-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Calls</CardTitle>
              <Phone className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.total}</div>
              <p className="text-xs text-muted-foreground">All time</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Outgoing</CardTitle>
              <PhoneOutgoing className="h-4 w-4 text-blue-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.outgoing}</div>
              <p className="text-xs text-muted-foreground">Calls made</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Incoming</CardTitle>
              <PhoneIncoming className="h-4 w-4 text-green-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.incoming}</div>
              <p className="text-xs text-muted-foreground">Calls received</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Missed</CardTitle>
              <PhoneMissed className="h-4 w-4 text-red-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.missed}</div>
              <p className="text-xs text-muted-foreground">Need follow-up</p>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Recent Calls</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {calls.map((call) => (
                <div key={call.id} className="flex items-start gap-4 p-4 border rounded-lg">
                  <div className="mt-1">{getCallIcon(call.type)}</div>
                  <div className="flex-1 space-y-1">
                    <div className="flex items-start justify-between">
                      <div>
                        <h4 className="font-semibold">{call.contact}</h4>
                        <p className="text-sm text-muted-foreground">{call.company}</p>
                      </div>
                      {getOutcomeBadge(call.outcome)}
                    </div>
                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                      <span>{call.phone}</span>
                      <span>•</span>
                      <div className="flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        <span>{call.duration}</span>
                      </div>
                      <span>•</span>
                      <span>
                        {call.date} at {call.time}
                      </span>
                    </div>
                    <p className="text-sm mt-2">{call.notes}</p>
                    {call.outcome === "callback" && (
                      <Button size="sm" variant="outline" className="mt-2 bg-transparent">
                        <Phone className="h-3 w-3 mr-2" />
                        Call Back
                      </Button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </ProtectedLayout>
  )
}
