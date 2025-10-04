"use client"

import { useState } from "react"
import { ProtectedLayout } from "@/components/protected-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Textarea } from "@/components/ui/textarea"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Search, Phone, Mail, MessageSquare, Calendar, Send } from "lucide-react"
import { useRouter } from "next/navigation"

export default function EmployeeLeadsPage() {
  const router = useRouter()
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedLead, setSelectedLead] = useState<any>(null)
  const [isFollowUpOpen, setIsFollowUpOpen] = useState(false)
  const [isEmailOpen, setIsEmailOpen] = useState(false)
  const [followUpNote, setFollowUpNote] = useState("")
  const [followUpDate, setFollowUpDate] = useState("")
  const [emailSubject, setEmailSubject] = useState("")
  const [emailBody, setEmailBody] = useState("")

  const [leads, setLeads] = useState([
    {
      id: 1,
      name: "Acme Corporation",
      email: "contact@acme.com",
      phone: "+1 (555) 123-4567",
      status: "New",
      loanType: "Business Loan",
      amount: "$50,000",
      lastContact: "2024-03-15",
      nextFollowUp: "2024-03-20",
      notes: "Interested in expansion loan",
    },
    {
      id: 2,
      name: "Tech Startup Inc",
      email: "hello@techstartup.com",
      phone: "+1 (555) 234-5678",
      status: "In Progress",
      loanType: "Equipment Financing",
      amount: "$25,000",
      lastContact: "2024-03-18",
      nextFollowUp: "2024-03-22",
      notes: "Needs equipment for new office",
    },
    {
      id: 3,
      name: "Small Business Co",
      email: "owner@smallbiz.com",
      phone: "+1 (555) 456-7890",
      status: "Follow Up",
      loanType: "Working Capital",
      amount: "$15,000",
      lastContact: "2024-03-10",
      nextFollowUp: "2024-03-19",
      notes: "Waiting for financial documents",
    },
    {
      id: 4,
      name: "Innovation Labs",
      email: "team@innovationlabs.com",
      phone: "+1 (555) 567-8901",
      status: "New",
      loanType: "Business Loan",
      amount: "$75,000",
      lastContact: "2024-03-17",
      nextFollowUp: "2024-03-21",
      notes: "R&D funding required",
    },
  ])

  const filteredLeads = leads.filter(
    (lead) =>
      lead.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      lead.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      lead.status.toLowerCase().includes(searchQuery.toLowerCase()),
  )

  const getStatusBadgeColor = (status: string) => {
    switch (status) {
      case "New":
        return "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200"
      case "In Progress":
        return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200"
      case "Follow Up":
        return "bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200"
      case "Converted":
        return "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200"
      default:
        return ""
    }
  }

  const handleAddFollowUp = () => {
    if (selectedLead) {
      const updatedLeads = leads.map((lead) =>
        lead.id === selectedLead.id
          ? {
              ...lead,
              notes: `${lead.notes}\n\nFollow-up (${new Date().toLocaleDateString()}): ${followUpNote}`,
              nextFollowUp: followUpDate,
              lastContact: new Date().toISOString().split("T")[0],
            }
          : lead,
      )
      setLeads(updatedLeads)
      setFollowUpNote("")
      setFollowUpDate("")
      setIsFollowUpOpen(false)
      setSelectedLead(null)
    }
  }

  const handleSendEmail = () => {
    if (selectedLead) {
      // Navigate to email page with pre-filled data
      router.push(
        `/employee/emails?to=${selectedLead.email}&subject=${encodeURIComponent(emailSubject)}&body=${encodeURIComponent(emailBody)}`,
      )
      setIsEmailOpen(false)
      setEmailSubject("")
      setEmailBody("")
      setSelectedLead(null)
    }
  }

  const openFollowUpDialog = (lead: any) => {
    setSelectedLead(lead)
    setIsFollowUpOpen(true)
  }

  const openEmailDialog = (lead: any) => {
    setSelectedLead(lead)
    setEmailSubject(`Follow-up: ${lead.loanType} Application`)
    setEmailBody(
      `Dear ${lead.name},\n\nI hope this email finds you well. I wanted to follow up regarding your ${lead.loanType} application for ${lead.amount}.\n\nBest regards`,
    )
    setIsEmailOpen(true)
  }

  return (
    <ProtectedLayout allowedRoles={["employee"]} title="My Leads">
      <div className="space-y-6">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">My Leads</h2>
          <p className="text-muted-foreground">Track and follow up with your assigned leads</p>
        </div>

        <div className="grid gap-4 md:grid-cols-4">
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium">Total Leads</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{leads.length}</div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium">New Leads</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{leads.filter((l) => l.status === "New").length}</div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium">In Progress</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{leads.filter((l) => l.status === "In Progress").length}</div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium">Follow Ups Due</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{leads.filter((l) => l.status === "Follow Up").length}</div>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>All Leads</CardTitle>
            <CardDescription>Manage your assigned leads and schedule follow-ups</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="mb-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  placeholder="Search leads by name, email, or status..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-9"
                />
              </div>
            </div>

            <div className="rounded-md border">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Company Name</TableHead>
                    <TableHead>Contact</TableHead>
                    <TableHead>Loan Details</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Next Follow-up</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredLeads.map((lead) => (
                    <TableRow key={lead.id}>
                      <TableCell className="font-medium">{lead.name}</TableCell>
                      <TableCell>
                        <div className="space-y-1">
                          <div className="flex items-center gap-2 text-sm">
                            <Mail className="h-3 w-3 text-muted-foreground" />
                            {lead.email}
                          </div>
                          <div className="flex items-center gap-2 text-sm text-muted-foreground">
                            <Phone className="h-3 w-3" />
                            {lead.phone}
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="space-y-1">
                          <p className="text-sm font-medium">{lead.loanType}</p>
                          <p className="text-sm text-muted-foreground">{lead.amount}</p>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge variant="secondary" className={getStatusBadgeColor(lead.status)}>
                          {lead.status}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2 text-sm">
                          <Calendar className="h-3 w-3 text-muted-foreground" />
                          {new Date(lead.nextFollowUp).toLocaleDateString()}
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex gap-2">
                          <Button size="sm" variant="outline" onClick={() => openFollowUpDialog(lead)}>
                            <MessageSquare className="h-3 w-3 mr-1" />
                            Follow Up
                          </Button>
                          <Button size="sm" variant="outline" onClick={() => openEmailDialog(lead)}>
                            <Send className="h-3 w-3 mr-1" />
                            Email
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Follow Up Dialog */}
      <Dialog open={isFollowUpOpen} onOpenChange={setIsFollowUpOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Add Follow-up Note</DialogTitle>
            <DialogDescription>Record your follow-up activity for {selectedLead?.name}</DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="followUpNote">Follow-up Notes</Label>
              <Textarea
                id="followUpNote"
                placeholder="Enter your follow-up notes..."
                value={followUpNote}
                onChange={(e) => setFollowUpNote(e.target.value)}
                rows={4}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="followUpDate">Next Follow-up Date</Label>
              <Input
                id="followUpDate"
                type="date"
                value={followUpDate}
                onChange={(e) => setFollowUpDate(e.target.value)}
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsFollowUpOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleAddFollowUp}>Save Follow-up</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Email Dialog */}
      <Dialog open={isEmailOpen} onOpenChange={setIsEmailOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Send Email to {selectedLead?.name}</DialogTitle>
            <DialogDescription>Compose an email to follow up with this lead</DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="emailTo">To</Label>
              <Input id="emailTo" value={selectedLead?.email || ""} disabled />
            </div>
            <div className="space-y-2">
              <Label htmlFor="emailSubject">Subject</Label>
              <Input
                id="emailSubject"
                placeholder="Email subject"
                value={emailSubject}
                onChange={(e) => setEmailSubject(e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="emailBody">Message</Label>
              <Textarea
                id="emailBody"
                placeholder="Email body"
                value={emailBody}
                onChange={(e) => setEmailBody(e.target.value)}
                rows={8}
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsEmailOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleSendEmail}>
              <Send className="h-4 w-4 mr-2" />
              Send Email
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </ProtectedLayout>
  )
}
