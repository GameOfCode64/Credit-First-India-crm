"use client"

import { ProtectedLayout } from "@/components/protected-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Users, Mail, Clock, CheckCircle2, Target, DollarSign } from "lucide-react"

export default function EmployeeDashboard() {
  const stats = [
    {
      title: "My Leads",
      value: "12",
      change: "+4 this week",
      icon: Target,
      description: "Active leads",
    },
    {
      title: "My Customers",
      value: "18",
      change: "+3 this month",
      icon: Users,
      description: "Assigned customers",
    },
    {
      title: "Unread Emails",
      value: "7",
      change: "2 urgent",
      icon: Mail,
      description: "In your inbox",
    },
    {
      title: "Hours Today",
      value: "6.5",
      change: "Currently checked in",
      icon: Clock,
      description: "Working hours",
    },
    {
      title: "Tasks Done",
      value: "12/15",
      change: "80% complete",
      icon: CheckCircle2,
      description: "This week",
    },
    {
      title: "Commission",
      value: "$4,200",
      change: "This month",
      icon: DollarSign,
      description: "Earnings",
    },
  ]

  return (
    <ProtectedLayout allowedRoles={["employee"]} title="Employee Dashboard">
      <div className="space-y-6">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Employee Dashboard</h2>
          <p className="text-muted-foreground">Manage your leads, customers and daily tasks</p>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {stats.map((stat) => (
            <Card key={stat.title}>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
                <stat.icon className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stat.value}</div>
                <p className="text-xs text-muted-foreground mt-1">{stat.description}</p>
                <div className="flex items-center mt-2">
                  <span className="text-xs font-medium text-blue-600">{stat.change}</span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>Quick Actions</CardTitle>
              <CardDescription>Common daily tasks</CardDescription>
            </CardHeader>
            <CardContent className="space-y-2">
              <a
                href="/employee/leads"
                className="flex items-center justify-between p-3 rounded-lg hover:bg-accent transition-colors"
              >
                <div className="flex items-center gap-3">
                  <Target className="h-5 w-5 text-primary" />
                  <div>
                    <p className="font-medium">Follow Up Leads</p>
                    <p className="text-sm text-muted-foreground">Track and contact leads</p>
                  </div>
                </div>
              </a>
              <a
                href="/employee/customers"
                className="flex items-center justify-between p-3 rounded-lg hover:bg-accent transition-colors"
              >
                <div className="flex items-center gap-3">
                  <Users className="h-5 w-5 text-primary" />
                  <div>
                    <p className="font-medium">View Customers</p>
                    <p className="text-sm text-muted-foreground">Manage customer accounts</p>
                  </div>
                </div>
              </a>
              <a
                href="/employee/emails"
                className="flex items-center justify-between p-3 rounded-lg hover:bg-accent transition-colors"
              >
                <div className="flex items-center gap-3">
                  <Mail className="h-5 w-5 text-primary" />
                  <div>
                    <p className="font-medium">Check Emails</p>
                    <p className="text-sm text-muted-foreground">View inbox and compose</p>
                  </div>
                </div>
              </a>
              <a
                href="/employee/tasks"
                className="flex items-center justify-between p-3 rounded-lg hover:bg-accent transition-colors"
              >
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="h-5 w-5 text-primary" />
                  <div>
                    <p className="font-medium">My Tasks</p>
                    <p className="text-sm text-muted-foreground">View and manage tasks</p>
                  </div>
                </div>
              </a>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Today's Schedule</CardTitle>
              <CardDescription>Your tasks for today</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-start gap-3">
                <div className="h-2 w-2 rounded-full bg-green-500 mt-2" />
                <div className="flex-1">
                  <p className="text-sm font-medium">Follow up with Acme Corp</p>
                  <p className="text-xs text-muted-foreground">Loan application review</p>
                  <p className="text-xs text-muted-foreground mt-1">10:00 AM</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="h-2 w-2 rounded-full bg-blue-500 mt-2" />
                <div className="flex-1">
                  <p className="text-sm font-medium">Customer meeting</p>
                  <p className="text-xs text-muted-foreground">Tech Startup Inc - Loan discussion</p>
                  <p className="text-xs text-muted-foreground mt-1">2:00 PM</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="h-2 w-2 rounded-full bg-yellow-500 mt-2" />
                <div className="flex-1">
                  <p className="text-sm font-medium">Submit weekly report</p>
                  <p className="text-xs text-muted-foreground">Due by end of day</p>
                  <p className="text-xs text-muted-foreground mt-1">5:00 PM</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </ProtectedLayout>
  )
}
