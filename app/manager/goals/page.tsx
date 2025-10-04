"use client"

import { ProtectedLayout } from "@/components/protected-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Plus, Target, TrendingUp, Users } from "lucide-react"

export default function ManagerGoals() {
  const teamGoals = [
    {
      id: 1,
      title: "Q2 Revenue Target",
      target: "$2,000,000",
      current: "$1,650,000",
      progress: 82.5,
      status: "on-track",
      deadline: "Jun 30, 2024",
    },
    {
      id: 2,
      title: "New Customers",
      target: "50",
      current: "38",
      progress: 76,
      status: "on-track",
      deadline: "Jun 30, 2024",
    },
    {
      id: 3,
      title: "Team Training Hours",
      target: "200 hrs",
      current: "145 hrs",
      progress: 72.5,
      status: "at-risk",
      deadline: "Jun 30, 2024",
    },
  ]

  const individualGoals = [
    { name: "Sarah Johnson", progress: 95, deals: 12, target: 15 },
    { name: "Mike Wilson", progress: 88, deals: 10, target: 12 },
    { name: "Lisa Anderson", progress: 75, deals: 8, target: 11 },
    { name: "John Davis", progress: 70, deals: 7, target: 10 },
  ]

  return (
    <ProtectedLayout allowedRoles={["manager"]} title="Goals & Targets">
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-3xl font-bold tracking-tight">Goals & Targets</h2>
            <p className="text-muted-foreground">Track team and individual performance goals</p>
          </div>
          <Button>
            <Plus className="h-4 w-4 mr-2" />
            Set New Goal
          </Button>
        </div>

        <div className="space-y-4">
          <h3 className="text-lg font-semibold flex items-center gap-2">
            <Target className="h-5 w-5" />
            Team Goals
          </h3>
          <div className="grid gap-4 md:grid-cols-3">
            {teamGoals.map((goal) => (
              <Card key={goal.id}>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-base">{goal.title}</CardTitle>
                    <Badge variant={goal.status === "on-track" ? "default" : "destructive"}>
                      {goal.status === "on-track" ? "On Track" : "At Risk"}
                    </Badge>
                  </div>
                  <CardDescription>Due: {goal.deadline}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Progress</span>
                      <span className="font-semibold">{goal.progress}%</span>
                    </div>
                    <Progress value={goal.progress} />
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-xs text-muted-foreground">Current</p>
                      <p className="text-lg font-bold">{goal.current}</p>
                    </div>
                    <TrendingUp className="h-4 w-4 text-muted-foreground" />
                    <div className="text-right">
                      <p className="text-xs text-muted-foreground">Target</p>
                      <p className="text-lg font-bold">{goal.target}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        <div className="space-y-4">
          <h3 className="text-lg font-semibold flex items-center gap-2">
            <Users className="h-5 w-5" />
            Individual Performance
          </h3>
          <Card>
            <CardHeader>
              <CardTitle>Team Member Goals</CardTitle>
              <CardDescription>Individual deal targets and progress</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {individualGoals.map((member) => (
                <div key={member.name} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-medium">{member.name}</span>
                    <span className="text-sm text-muted-foreground">
                      {member.deals} / {member.target} deals
                    </span>
                  </div>
                  <Progress value={member.progress} />
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </ProtectedLayout>
  )
}
