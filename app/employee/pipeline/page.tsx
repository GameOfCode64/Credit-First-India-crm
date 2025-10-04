"use client"

import type React from "react"

import { ProtectedLayout } from "@/components/protected-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Plus, Mail, Phone } from "lucide-react"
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

type Deal = {
  id: string
  title: string
  company: string
  value: string
  contact: string
  email: string
  phone: string
  stage: "lead" | "qualified" | "proposal" | "negotiation" | "closed"
}

export default function PipelinePage() {
  const [deals, setDeals] = useState<Deal[]>([
    {
      id: "1",
      title: "Business Loan",
      company: "Acme Corp",
      value: "$50,000",
      contact: "John Smith",
      email: "john@acme.com",
      phone: "+1 234-567-8900",
      stage: "lead",
    },
    {
      id: "2",
      title: "Personal Loan",
      company: "Tech Startup Inc",
      value: "$25,000",
      contact: "Sarah Johnson",
      email: "sarah@techstartup.com",
      phone: "+1 234-567-8901",
      stage: "qualified",
    },
    {
      id: "3",
      title: "Home Loan",
      company: "Green Energy Co",
      value: "$200,000",
      contact: "Mike Wilson",
      email: "mike@greenenergy.com",
      phone: "+1 234-567-8902",
      stage: "proposal",
    },
    {
      id: "4",
      title: "Auto Loan",
      company: "Fashion Retail",
      value: "$35,000",
      contact: "Emily Brown",
      email: "emily@fashion.com",
      phone: "+1 234-567-8903",
      stage: "negotiation",
    },
  ])

  const [draggedDeal, setDraggedDeal] = useState<Deal | null>(null)
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)

  const stages = [
    { id: "lead", title: "New Leads", color: "bg-slate-100" },
    { id: "qualified", title: "Qualified", color: "bg-blue-100" },
    { id: "proposal", title: "Proposal Sent", color: "bg-yellow-100" },
    { id: "negotiation", title: "Negotiation", color: "bg-orange-100" },
    { id: "closed", title: "Closed Won", color: "bg-green-100" },
  ]

  const handleDragStart = (deal: Deal) => {
    setDraggedDeal(deal)
  }

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault()
  }

  const handleDrop = (stage: string) => {
    if (draggedDeal) {
      setDeals(deals.map((deal) => (deal.id === draggedDeal.id ? { ...deal, stage: stage as Deal["stage"] } : deal)))
      setDraggedDeal(null)
    }
  }

  const handleAddDeal = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const formData = new FormData(e.currentTarget)
    const newDeal: Deal = {
      id: Date.now().toString(),
      title: formData.get("title") as string,
      company: formData.get("company") as string,
      value: formData.get("value") as string,
      contact: formData.get("contact") as string,
      email: formData.get("email") as string,
      phone: formData.get("phone") as string,
      stage: "lead",
    }
    setDeals([...deals, newDeal])
    setIsAddDialogOpen(false)
  }

  const getTotalValue = (stage: string) => {
    return deals
      .filter((deal) => deal.stage === stage)
      .reduce((sum, deal) => sum + Number.parseInt(deal.value.replace(/[$,]/g, "")), 0)
  }

  return (
    <ProtectedLayout allowedRoles={["employee"]} title="Deal Pipeline">
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-3xl font-bold tracking-tight">Deal Pipeline</h2>
            <p className="text-muted-foreground">Visual workflow board for managing deals</p>
          </div>
          <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
            <DialogTrigger asChild>
              <Button>
                <Plus className="h-4 w-4 mr-2" />
                Add Deal
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Add New Deal</DialogTitle>
                <DialogDescription>Create a new deal in your pipeline</DialogDescription>
              </DialogHeader>
              <form onSubmit={handleAddDeal} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="title">Deal Title</Label>
                  <Input id="title" name="title" placeholder="Business Loan" required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="company">Company</Label>
                  <Input id="company" name="company" placeholder="Acme Corp" required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="value">Deal Value</Label>
                  <Input id="value" name="value" placeholder="$50,000" required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="contact">Contact Name</Label>
                  <Input id="contact" name="contact" placeholder="John Smith" required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input id="email" name="email" type="email" placeholder="john@acme.com" required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone">Phone</Label>
                  <Input id="phone" name="phone" placeholder="+1 234-567-8900" required />
                </div>
                <Button type="submit" className="w-full">
                  Add Deal
                </Button>
              </form>
            </DialogContent>
          </Dialog>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
          {stages.map((stage) => (
            <div key={stage.id} className="space-y-3" onDragOver={handleDragOver} onDrop={() => handleDrop(stage.id)}>
              <div className={`${stage.color} rounded-lg p-3`}>
                <h3 className="font-semibold text-sm">{stage.title}</h3>
                <p className="text-xs text-muted-foreground mt-1">
                  {deals.filter((d) => d.stage === stage.id).length} deals • ${getTotalValue(stage.id).toLocaleString()}
                </p>
              </div>

              <div className="space-y-2">
                {deals
                  .filter((deal) => deal.stage === stage.id)
                  .map((deal) => (
                    <Card
                      key={deal.id}
                      draggable
                      onDragStart={() => handleDragStart(deal)}
                      className="cursor-move hover:shadow-md transition-shadow"
                    >
                      <CardHeader className="p-4">
                        <CardTitle className="text-sm">{deal.title}</CardTitle>
                        <p className="text-xs text-muted-foreground">{deal.company}</p>
                      </CardHeader>
                      <CardContent className="p-4 pt-0 space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="text-lg font-bold text-primary">{deal.value}</span>
                        </div>
                        <div className="text-xs space-y-1">
                          <p className="font-medium">{deal.contact}</p>
                          <div className="flex items-center gap-2">
                            <Mail className="h-3 w-3" />
                            <span className="text-muted-foreground truncate">{deal.email}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Phone className="h-3 w-3" />
                            <span className="text-muted-foreground">{deal.phone}</span>
                          </div>
                        </div>
                        <div className="flex gap-1 pt-2">
                          <Button size="sm" variant="outline" className="h-7 text-xs flex-1 bg-transparent">
                            <Mail className="h-3 w-3 mr-1" />
                            Email
                          </Button>
                          <Button size="sm" variant="outline" className="h-7 text-xs flex-1 bg-transparent">
                            <Phone className="h-3 w-3 mr-1" />
                            Call
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </ProtectedLayout>
  )
}
