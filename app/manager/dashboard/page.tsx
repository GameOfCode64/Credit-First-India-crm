"use client"

import { ProtectedLayout } from "@/components/protected-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Users, Target, TrendingUp, CheckCircle2 } from "lucide-react"

export default function ManagerDashboard() {
  const stats = [
    {
      title: "Team Members",
      value: "12",
      change: "+2 this month",
      icon: Users,
      description: "Active team members",
    },
    {
      title: "Active Leads",
      value: "34",
      change: "+8 this week",
      icon: Target,
      description: "Leads in pipeline",
    },
    {
      title: "Conversion Rate",
      value: "24%",
      change: "+3% from last month",
      icon: TrendingUp,
      description: "Lead to customer",
    },
    {
      title: "Tasks Completed",
      value: "89%",
      change: "Team average",
      icon: CheckCircle2,
      description: "This month",
    },
  ]

  return (
    <ProtectedLayout allowedRoles={["manager"]} title="Manager Dashboard">
      <div className="space-y-6">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Manager Dashboard</h2>
          <p className="text-muted-foreground">Manage your team and track lead performance</p>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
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
                  <span className="text-xs font-medium text-green-600">{stat.change}</span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>Quick Actions</CardTitle>
              <CardDescription>Common management tasks</CardDescription>
            </CardHeader>
            <CardContent className="space-y-2">
              <a
                href="/manager/leads"
                className="flex items-center justify-between p-3 rounded-lg hover:bg-accent transition-colors"
              >
                <div className="flex items-center gap-3">
                  <Target className="h-5 w-5 text-primary" />
                  <div>
                    <p className="font-medium">Manage Leads</p>
                    <p className="text-sm text-muted-foreground">View and update lead status</p>
                  </div>
                </div>
              </a>
              <a
                href="/manager/team"
                className="flex items-center justify-between p-3 rounded-lg hover:bg-accent transition-colors"
              >
                <div className="flex items-center gap-3">
                  <Users className="h-5 w-5 text-primary" />
                  <div>
                    <p className="font-medium">Team Management</p>
                    <p className="text-sm text-muted-foreground">Monitor team performance</p>
                  </div>
                </div>
              </a>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Top Performers</CardTitle>
              <CardDescription>This month's leading team members</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center">
                    <span className="text-sm font-semibold text-primary">1</span>
                  </div>
                  <div>
                    <p className="text-sm font-medium">Sarah Johnson</p>
                    <p className="text-xs text-muted-foreground">12 conversions</p>
                  </div>
                </div>
                <span className="text-sm font-semibold text-green-600">95%</span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center">
                    <span className="text-sm font-semibold text-primary">2</span>
                  </div>
                  <div>
                    <p className="text-sm font-medium">Mike Wilson</p>
                    <p className="text-xs text-muted-foreground">10 conversions</p>
                  </div>
                </div>
                <span className="text-sm font-semibold text-green-600">92%</span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center">
                    <span className="text-sm font-semibold text-primary">3</span>
                  </div>
                  <div>
                    <p className="text-sm font-medium">Lisa Anderson</p>
                    <p className="text-xs text-muted-foreground">8 conversions</p>
                  </div>
                </div>
                <span className="text-sm font-semibold text-green-600">88%</span>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </ProtectedLayout>
  )
}
