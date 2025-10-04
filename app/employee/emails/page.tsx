"use client"

import { useState } from "react"
import { ProtectedLayout } from "@/components/protected-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Mail, Send, Inbox, Star, Reply, Trash2, Archive, ArrowLeft } from "lucide-react"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Separator } from "@/components/ui/separator"

interface Email {
  id: number
  from: string
  subject: string
  preview: string
  body: string
  time: string
  read: boolean
  starred: boolean
}

export default function EmailsPage() {
  const [isComposeOpen, setIsComposeOpen] = useState(false)
  const [newEmail, setNewEmail] = useState({ to: "", subject: "", body: "" })
  const [selectedEmail, setSelectedEmail] = useState<Email | null>(null)
  const [emails, setEmails] = useState<Email[]>([
    {
      id: 1,
      from: "manager@company.com",
      subject: "Weekly Report Due",
      preview: "Please submit your weekly report by end of day Friday...",
      body: "Hi Team,\n\nThis is a reminder that your weekly reports are due by end of day Friday. Please ensure you include:\n\n- Tasks completed this week\n- Ongoing projects status\n- Any blockers or concerns\n- Plans for next week\n\nPlease submit your reports through the usual channels.\n\nBest regards,\nYour Manager",
      time: "2 hours ago",
      read: false,
      starred: true,
    },
    {
      id: 2,
      from: "john.smith@email.com",
      subject: "Loan Application Follow-up",
      preview: "Thank you for your assistance with my loan application...",
      body: "Dear Finance Team,\n\nThank you for your assistance with my loan application. I wanted to follow up on the status of my personal loan request submitted last week.\n\nApplication Reference: PL-2024-1234\nAmount Requested: $50,000\nPurpose: Home Renovation\n\nCould you please provide an update on the approval timeline? I'm happy to provide any additional documentation if needed.\n\nThank you for your time and assistance.\n\nBest regards,\nJohn Smith\nPhone: (555) 123-4567",
      time: "5 hours ago",
      read: false,
      starred: false,
    },
    {
      id: 3,
      from: "hr@company.com",
      subject: "Benefits Enrollment Reminder",
      preview: "This is a reminder that benefits enrollment closes next week...",
      body: "Dear Employee,\n\nThis is a reminder that the annual benefits enrollment period closes next week on Friday, March 15th.\n\nPlease review and update your selections for:\n- Health Insurance\n- Dental Coverage\n- Vision Plan\n- 401(k) Contributions\n- Life Insurance\n\nLog in to the HR portal to make your selections. If you don't make changes, your current benefits will continue.\n\nFor questions, contact HR at hr@company.com or ext. 5000.\n\nBest regards,\nHuman Resources Department",
      time: "1 day ago",
      read: true,
      starred: false,
    },
    {
      id: 4,
      from: "jane.doe@email.com",
      subject: "Re: EMI Payment Confirmation",
      preview: "I have received the payment confirmation. Thank you...",
      body: "Hello,\n\nI have received the payment confirmation for my March EMI payment. Thank you for processing it promptly.\n\nPayment Details:\n- Loan Account: LA-2023-5678\n- Amount Paid: $1,250.00\n- Payment Date: March 1, 2024\n- Transaction ID: TXN-987654321\n\nEverything looks correct. I appreciate your excellent service.\n\nBest regards,\nJane Doe",
      time: "2 days ago",
      read: true,
      starred: false,
    },
    {
      id: 5,
      from: "support@company.com",
      subject: "System Maintenance Notice",
      preview: "Our systems will undergo scheduled maintenance this weekend...",
      body: "Dear Users,\n\nPlease be advised that our systems will undergo scheduled maintenance this weekend:\n\nDate: Saturday, March 9, 2024\nTime: 11:00 PM - 3:00 AM EST\nDuration: Approximately 4 hours\n\nDuring this time, the following services will be unavailable:\n- Online Banking Portal\n- Mobile App\n- Customer Service Chat\n\nATM services and phone banking will remain available.\n\nWe apologize for any inconvenience and appreciate your patience as we work to improve our systems.\n\nBest regards,\nIT Support Team",
      time: "3 days ago",
      read: true,
      starred: false,
    },
  ])

  const handleSendEmail = () => {
    if (newEmail.to && newEmail.subject && newEmail.body) {
      const sentEmail: Email = {
        id: emails.length + 1,
        from: "me@company.com",
        subject: `Sent: ${newEmail.subject}`,
        preview: newEmail.body.substring(0, 50) + "...",
        body: newEmail.body,
        time: "Just now",
        read: true,
        starred: false,
      }
      setEmails([sentEmail, ...emails])
      setNewEmail({ to: "", subject: "", body: "" })
      setIsComposeOpen(false)
    }
  }

  const handleReply = (email: Email) => {
    setNewEmail({
      to: email.from,
      subject: `Re: ${email.subject}`,
      body: `\n\n---\nOn ${email.time}, ${email.from} wrote:\n${email.body}`,
    })
    setSelectedEmail(null)
    setIsComposeOpen(true)
  }

  const handleDelete = (id: number) => {
    setEmails(emails.filter((email) => email.id !== id))
    setSelectedEmail(null)
  }

  const handleArchive = (id: number) => {
    setEmails(emails.filter((email) => email.id !== id))
    setSelectedEmail(null)
  }

  const toggleStar = (id: number) => {
    setEmails(emails.map((email) => (email.id === id ? { ...email, starred: !email.starred } : email)))
  }

  const markAsRead = (email: Email) => {
    setEmails(emails.map((e) => (e.id === email.id ? { ...e, read: true } : e)))
    setSelectedEmail(email)
  }

  const unreadCount = emails.filter((e) => !e.read).length
  const starredEmails = emails.filter((e) => e.starred)

  if (selectedEmail) {
    return (
      <ProtectedLayout allowedRoles={["employee"]} title="Email">
        <div className="space-y-6">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon" onClick={() => setSelectedEmail(null)}>
              <ArrowLeft className="h-4 w-4" />
            </Button>
            <div className="flex-1">
              <h2 className="text-2xl font-bold tracking-tight">{selectedEmail.subject}</h2>
              <p className="text-sm text-muted-foreground">{selectedEmail.from}</p>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="icon" onClick={() => toggleStar(selectedEmail.id)}>
                <Star className={`h-4 w-4 ${selectedEmail.starred ? "fill-yellow-400 text-yellow-400" : ""}`} />
              </Button>
              <Button variant="outline" size="icon" onClick={() => handleReply(selectedEmail)}>
                <Reply className="h-4 w-4" />
              </Button>
              <Button variant="outline" size="icon" onClick={() => handleArchive(selectedEmail.id)}>
                <Archive className="h-4 w-4" />
              </Button>
              <Button variant="outline" size="icon" onClick={() => handleDelete(selectedEmail.id)}>
                <Trash2 className="h-4 w-4" />
              </Button>
            </div>
          </div>

          <Card>
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="space-y-1">
                  <CardTitle className="text-base">From: {selectedEmail.from}</CardTitle>
                  <CardDescription>Received {selectedEmail.time}</CardDescription>
                </div>
              </div>
            </CardHeader>
            <Separator />
            <CardContent className="pt-6">
              <ScrollArea className="h-[500px] pr-4">
                <div className="whitespace-pre-wrap text-sm leading-relaxed">{selectedEmail.body}</div>
              </ScrollArea>
            </CardContent>
            <Separator />
            <CardContent className="pt-6">
              <Button onClick={() => handleReply(selectedEmail)}>
                <Reply className="mr-2 h-4 w-4" />
                Reply
              </Button>
            </CardContent>
          </Card>
        </div>
      </ProtectedLayout>
    )
  }

  return (
    <ProtectedLayout allowedRoles={["employee"]} title="Email">
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-3xl font-bold tracking-tight">Email</h2>
            <p className="text-muted-foreground">Manage your inbox and compose messages</p>
          </div>
          <Dialog open={isComposeOpen} onOpenChange={setIsComposeOpen}>
            <DialogTrigger asChild>
              <Button>
                <Send className="mr-2 h-4 w-4" />
                Compose
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[600px]">
              <DialogHeader>
                <DialogTitle>Compose Email</DialogTitle>
                <DialogDescription>Send a new email message</DialogDescription>
              </DialogHeader>
              <div className="space-y-4 py-4">
                <div className="space-y-2">
                  <Label htmlFor="to">To</Label>
                  <Input
                    id="to"
                    placeholder="recipient@example.com"
                    value={newEmail.to}
                    onChange={(e) => setNewEmail({ ...newEmail, to: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="subject">Subject</Label>
                  <Input
                    id="subject"
                    placeholder="Email subject"
                    value={newEmail.subject}
                    onChange={(e) => setNewEmail({ ...newEmail, subject: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="body">Message</Label>
                  <Textarea
                    id="body"
                    placeholder="Write your message here..."
                    rows={8}
                    value={newEmail.body}
                    onChange={(e) => setNewEmail({ ...newEmail, body: e.target.value })}
                  />
                </div>
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setIsComposeOpen(false)}>
                  Cancel
                </Button>
                <Button onClick={handleSendEmail}>
                  <Send className="mr-2 h-4 w-4" />
                  Send Email
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium">Total Emails</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{emails.length}</div>
              <p className="text-xs text-muted-foreground mt-1">In your inbox</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium">Unread</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{unreadCount}</div>
              <p className="text-xs text-muted-foreground mt-1">Requires attention</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium">Starred</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{starredEmails.length}</div>
              <p className="text-xs text-muted-foreground mt-1">Important messages</p>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Inbox</CardTitle>
            <CardDescription>Your email messages</CardDescription>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue="all" className="space-y-4">
              <TabsList>
                <TabsTrigger value="all">
                  <Inbox className="mr-2 h-4 w-4" />
                  All
                </TabsTrigger>
                <TabsTrigger value="unread">
                  <Mail className="mr-2 h-4 w-4" />
                  Unread ({unreadCount})
                </TabsTrigger>
                <TabsTrigger value="starred">
                  <Star className="mr-2 h-4 w-4" />
                  Starred
                </TabsTrigger>
              </TabsList>

              <TabsContent value="all" className="space-y-2">
                {emails.map((email) => (
                  <div
                    key={email.id}
                    className={`p-4 rounded-lg border transition-colors hover:bg-accent cursor-pointer ${
                      !email.read ? "bg-muted/50" : ""
                    }`}
                    onClick={() => markAsRead(email)}
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-1 space-y-1">
                        <div className="flex items-center gap-2">
                          <p className={`text-sm font-medium ${!email.read ? "font-semibold" : ""}`}>{email.from}</p>
                          {!email.read && <Badge className="h-5 px-1.5 text-xs">New</Badge>}
                        </div>
                        <p className={`text-sm ${!email.read ? "font-semibold" : ""}`}>{email.subject}</p>
                        <p className="text-sm text-muted-foreground line-clamp-1">{email.preview}</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          onClick={(e) => {
                            e.stopPropagation()
                            toggleStar(email.id)
                          }}
                          className="p-1 hover:bg-accent rounded"
                        >
                          <Star
                            className={`h-4 w-4 ${email.starred ? "fill-yellow-400 text-yellow-400" : "text-muted-foreground"}`}
                          />
                        </button>
                        <p className="text-xs text-muted-foreground whitespace-nowrap">{email.time}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </TabsContent>

              <TabsContent value="unread" className="space-y-2">
                {emails
                  .filter((e) => !e.read)
                  .map((email) => (
                    <div
                      key={email.id}
                      className="p-4 rounded-lg border bg-muted/50 transition-colors hover:bg-accent cursor-pointer"
                      onClick={() => markAsRead(email)}
                    >
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex-1 space-y-1">
                          <div className="flex items-center gap-2">
                            <p className="text-sm font-semibold">{email.from}</p>
                            <Badge className="h-5 px-1.5 text-xs">New</Badge>
                          </div>
                          <p className="text-sm font-semibold">{email.subject}</p>
                          <p className="text-sm text-muted-foreground line-clamp-1">{email.preview}</p>
                        </div>
                        <div className="flex items-center gap-2">
                          <button
                            onClick={(e) => {
                              e.stopPropagation()
                              toggleStar(email.id)
                            }}
                            className="p-1 hover:bg-accent rounded"
                          >
                            <Star
                              className={`h-4 w-4 ${email.starred ? "fill-yellow-400 text-yellow-400" : "text-muted-foreground"}`}
                            />
                          </button>
                          <p className="text-xs text-muted-foreground whitespace-nowrap">{email.time}</p>
                        </div>
                      </div>
                    </div>
                  ))}
              </TabsContent>

              <TabsContent value="starred" className="space-y-2">
                {starredEmails.map((email) => (
                  <div
                    key={email.id}
                    className={`p-4 rounded-lg border transition-colors hover:bg-accent cursor-pointer ${
                      !email.read ? "bg-muted/50" : ""
                    }`}
                    onClick={() => markAsRead(email)}
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-1 space-y-1">
                        <div className="flex items-center gap-2">
                          <p className={`text-sm font-medium ${!email.read ? "font-semibold" : ""}`}>{email.from}</p>
                          {!email.read && <Badge className="h-5 px-1.5 text-xs">New</Badge>}
                        </div>
                        <p className={`text-sm ${!email.read ? "font-semibold" : ""}`}>{email.subject}</p>
                        <p className="text-sm text-muted-foreground line-clamp-1">{email.preview}</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          onClick={(e) => {
                            e.stopPropagation()
                            toggleStar(email.id)
                          }}
                          className="p-1 hover:bg-accent rounded"
                        >
                          <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                        </button>
                        <p className="text-xs text-muted-foreground whitespace-nowrap">{email.time}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      </div>
    </ProtectedLayout>
  )
}
