"use client"

import { ProtectedLayout } from "@/components/protected-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Bell, Mail, CheckCircle2, Info, TrendingUp, Calendar } from "lucide-react"
import { useState } from "react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

type Notification = {
  id: string
  type: "info" | "success" | "warning" | "alert"
  category: "lead" | "task" | "email" | "system" | "meeting"
  title: string
  message: string
  time: string
  read: boolean
}

export default function NotificationsPage() {
  const [notifications, setNotifications] = useState<Notification[]>([
    {
      id: "1",
      type: "success",
      category: "lead",
      title: "New Lead Assigned",
      message: "You have been assigned a new lead: Acme Corp - Business Loan",
      time: "5 minutes ago",
      read: false,
    },
    {
      id: "2",
      type: "warning",
      category: "task",
      title: "Task Due Soon",
      message: "Follow up with Tech Startup Inc is due in 2 hours",
      time: "1 hour ago",
      read: false,
    },
    {
      id: "3",
      type: "info",
      category: "email",
      title: "New Email",
      message: "You received a new email from Sarah Johnson",
      time: "2 hours ago",
      read: false,
    },
    {
      id: "4",
      type: "alert",
      category: "meeting",
      title: "Meeting Reminder",
      message: "Client meeting with Green Energy Co starts in 30 minutes",
      time: "3 hours ago",
      read: true,
    },
    {
      id: "5",
      type: "success",
      category: "lead",
      title: "Lead Converted",
      message: "Fashion Retail has been converted to a customer",
      time: "5 hours ago",
      read: true,
    },
    {
      id: "6",
      type: "info",
      category: "system",
      title: "System Update",
      message: "New features have been added to the CRM. Check them out!",
      time: "1 day ago",
      read: true,
    },
  ])

  const markAsRead = (id: string) => {
    setNotifications(notifications.map((n) => (n.id === id ? { ...n, read: true } : n)))
  }

  const markAllAsRead = () => {
    setNotifications(notifications.map((n) => ({ ...n, read: true })))
  }

  const getIcon = (category: Notification["category"]) => {
    switch (category) {
      case "lead":
        return <TrendingUp className="h-5 w-5" />
      case "task":
        return <CheckCircle2 className="h-5 w-5" />
      case "email":
        return <Mail className="h-5 w-5" />
      case "meeting":
        return <Calendar className="h-5 w-5" />
      case "system":
        return <Info className="h-5 w-5" />
    }
  }

  const getTypeColor = (type: Notification["type"]) => {
    switch (type) {
      case "success":
        return "text-green-600 bg-green-50"
      case "warning":
        return "text-yellow-600 bg-yellow-50"
      case "alert":
        return "text-red-600 bg-red-50"
      case "info":
        return "text-blue-600 bg-blue-50"
    }
  }

  const unreadCount = notifications.filter((n) => !n.read).length

  const filterNotifications = (category?: Notification["category"]) => {
    if (!category) return notifications
    return notifications.filter((n) => n.category === category)
  }

  return (
    <ProtectedLayout allowedRoles={["employee"]} title="Notifications">
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-3xl font-bold tracking-tight flex items-center gap-2">
              <Bell className="h-8 w-8" />
              Notifications
            </h2>
            <p className="text-muted-foreground">Stay updated with your leads, tasks, and activities</p>
          </div>
          {unreadCount > 0 && (
            <Button onClick={markAllAsRead} variant="outline">
              Mark All as Read
            </Button>
          )}
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Unread</CardTitle>
              <Bell className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{unreadCount}</div>
              <p className="text-xs text-muted-foreground">New notifications</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Today</CardTitle>
              <Calendar className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {notifications.filter((n) => n.time.includes("ago") && !n.time.includes("day")).length}
              </div>
              <p className="text-xs text-muted-foreground">Received today</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total</CardTitle>
              <Info className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{notifications.length}</div>
              <p className="text-xs text-muted-foreground">All notifications</p>
            </CardContent>
          </Card>
        </div>

        <Tabs defaultValue="all" className="space-y-4">
          <TabsList>
            <TabsTrigger value="all">All</TabsTrigger>
            <TabsTrigger value="lead">Leads</TabsTrigger>
            <TabsTrigger value="task">Tasks</TabsTrigger>
            <TabsTrigger value="email">Emails</TabsTrigger>
            <TabsTrigger value="meeting">Meetings</TabsTrigger>
          </TabsList>

          {["all", "lead", "task", "email", "meeting"].map((tab) => (
            <TabsContent key={tab} value={tab}>
              <Card>
                <CardContent className="pt-6">
                  <div className="space-y-3">
                    {filterNotifications(tab === "all" ? undefined : (tab as Notification["category"])).map(
                      (notification) => (
                        <div
                          key={notification.id}
                          className={`flex items-start gap-4 p-4 rounded-lg border transition-colors ${
                            !notification.read ? "bg-accent/50" : "bg-background"
                          }`}
                        >
                          <div className={`p-2 rounded-lg ${getTypeColor(notification.type)}`}>
                            {getIcon(notification.category)}
                          </div>
                          <div className="flex-1 space-y-1">
                            <div className="flex items-start justify-between">
                              <h4 className="font-semibold">{notification.title}</h4>
                              {!notification.read && (
                                <Badge variant="default" className="ml-2">
                                  New
                                </Badge>
                              )}
                            </div>
                            <p className="text-sm text-muted-foreground">{notification.message}</p>
                            <p className="text-xs text-muted-foreground">{notification.time}</p>
                          </div>
                          {!notification.read && (
                            <Button size="sm" variant="ghost" onClick={() => markAsRead(notification.id)}>
                              Mark as Read
                            </Button>
                          )}
                        </div>
                      ),
                    )}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </ProtectedLayout>
  )
}
