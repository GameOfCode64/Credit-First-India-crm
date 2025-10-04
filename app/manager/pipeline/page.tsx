"use client"

import { ProtectedLayout } from "@/components/protected-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Plus, DollarSign, User } from "lucide-react"
import { useState } from "react"

export default function ManagerPipeline() {
  const [deals] = useState({
    prospecting: [
      { id: 1, name: "ABC Corp", value: "$50,000", assignee: "Sarah J.", probability: "20%" },
      { id: 2, name: "XYZ Ltd", value: "$35,000", assignee: "Mike W.", probability: "15%" },
    ],
    qualification: [
      { id: 3, name: "Tech Solutions", value: "$75,000", assignee: "Lisa A.", probability: "40%" },
      { id: 4, name: "Global Inc", value: "$120,000", assignee: "Sarah J.", probability: "35%" },
    ],
    proposal: [
      { id: 5, name: "Startup Co", value: "$45,000", assignee: "Mike W.", probability: "60%" },
      { id: 6, name: "Enterprise LLC", value: "$200,000", assignee: "Lisa A.", probability: "55%" },
    ],
    negotiation: [{ id: 7, name: "Finance Group", value: "$90,000", assignee: "Sarah J.", probability: "80%" }],
    closed: [
      { id: 8, name: "Success Corp", value: "$65,000", assignee: "Mike W.", probability: "100%" },
      { id: 9, name: "Winner Ltd", value: "$85,000", assignee: "Lisa A.", probability: "100%" },
    ],
  })

  const stages = [
    { key: "prospecting", title: "Prospecting", color: "bg-slate-100" },
    { key: "qualification", title: "Qualification", color: "bg-blue-100" },
    { key: "proposal", title: "Proposal", color: "bg-purple-100" },
    { key: "negotiation", title: "Negotiation", color: "bg-orange-100" },
    { key: "closed", title: "Closed Won", color: "bg-green-100" },
  ]

  return (
    <ProtectedLayout allowedRoles={["manager"]} title="Team Pipeline">
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-3xl font-bold tracking-tight">Team Pipeline</h2>
            <p className="text-muted-foreground">Visual workflow board for team deals</p>
          </div>
          <Button>
            <Plus className="h-4 w-4 mr-2" />
            Add Deal
          </Button>
        </div>

        <div className="flex gap-4 overflow-x-auto pb-4">
          {stages.map((stage) => (
            <div key={stage.key} className="flex-shrink-0 w-80">
              <Card className={stage.color}>
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm font-medium flex items-center justify-between">
                    {stage.title}
                    <Badge variant="secondary">{deals[stage.key as keyof typeof deals].length}</Badge>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  {deals[stage.key as keyof typeof deals].map((deal) => (
                    <Card key={deal.id} className="bg-background hover:shadow-md transition-shadow cursor-pointer">
                      <CardContent className="p-4 space-y-2">
                        <h4 className="font-semibold">{deal.name}</h4>
                        <div className="flex items-center justify-between text-sm">
                          <div className="flex items-center gap-1 text-muted-foreground">
                            <DollarSign className="h-3 w-3" />
                            <span>{deal.value}</span>
                          </div>
                          <Badge variant="outline">{deal.probability}</Badge>
                        </div>
                        <div className="flex items-center gap-1 text-xs text-muted-foreground">
                          <User className="h-3 w-3" />
                          <span>{deal.assignee}</span>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </CardContent>
              </Card>
            </div>
          ))}
        </div>
      </div>
    </ProtectedLayout>
  )
}
