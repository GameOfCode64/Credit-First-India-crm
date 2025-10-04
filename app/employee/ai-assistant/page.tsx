"use client"

import { ProtectedLayout } from "@/components/protected-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Sparkles, Mail, FileText, TrendingUp, MessageSquare, Zap, Send, Copy, RefreshCw } from "lucide-react"
import { useState } from "react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Label } from "@/components/ui/label"

export default function AIAssistantPage() {
  const [emailPrompt, setEmailPrompt] = useState("")
  const [generatedEmail, setGeneratedEmail] = useState("")
  const [chatMessages, setChatMessages] = useState<{ role: string; content: string }[]>([
    { role: "assistant", content: "Hello! I'm your AI assistant. How can I help you today?" },
  ])
  const [chatInput, setChatInput] = useState("")

  const generateEmail = () => {
    const templates = [
      `Subject: Follow-up on Your Loan Application

Dear [Customer Name],

I hope this email finds you well. I wanted to follow up on your recent loan application submitted on [Date].

We have reviewed your application and are pleased to inform you that it has been approved for the next stage. We would like to schedule a meeting to discuss the terms and conditions.

Please let me know your availability for a call this week.

Best regards,
[Your Name]`,
      `Subject: Thank You for Your Interest

Dear [Customer Name],

Thank you for considering our financial services for your business needs. We appreciate the opportunity to work with you.

Based on our initial discussion, I have prepared a customized loan proposal that aligns with your requirements. Please find the details attached.

I would be happy to schedule a call to walk you through the proposal and answer any questions you may have.

Looking forward to hearing from you.

Best regards,
[Your Name]`,
    ]
    setGeneratedEmail(templates[Math.floor(Math.random() * templates.length)])
  }

  const handleChatSend = () => {
    if (!chatInput.trim()) return

    setChatMessages([...chatMessages, { role: "user", content: chatInput }])

    setTimeout(() => {
      const responses = [
        "Based on the customer's profile, I recommend offering a 5-year term with a competitive interest rate of 6.5%. This aligns with their credit score and business history.",
        "The lead score for this prospect is 85/100. They have strong financials and a good credit history. I suggest prioritizing this lead for immediate follow-up.",
        "Here's a summary of your top 5 leads this week: 3 are in the proposal stage, 2 are ready for closing. The total potential value is $450,000.",
        "I've analyzed the customer's payment history. They have been consistent with payments and qualify for a loan amount increase of up to 20%.",
      ]
      setChatMessages((prev) => [
        ...prev,
        { role: "assistant", content: responses[Math.floor(Math.random() * responses.length)] },
      ])
    }, 1000)

    setChatInput("")
  }

  const leadScores = [
    { name: "Acme Corp", score: 92, reason: "Strong financials, repeat customer" },
    { name: "Tech Startup Inc", score: 85, reason: "Good credit, growing business" },
    { name: "Green Energy Co", score: 78, reason: "Stable revenue, new to market" },
    { name: "Fashion Retail", score: 71, reason: "Seasonal business, moderate risk" },
  ]

  return (
    <ProtectedLayout allowedRoles={["employee"]} title="AI Assistant">
      <div className="space-y-6">
        <div>
          <h2 className="text-3xl font-bold tracking-tight flex items-center gap-2">
            <Sparkles className="h-8 w-8 text-primary" />
            AI Assistant
          </h2>
          <p className="text-muted-foreground">Powered by AI to help you work smarter and faster</p>
        </div>

        <Tabs defaultValue="chat" className="space-y-4">
          <TabsList>
            <TabsTrigger value="chat">
              <MessageSquare className="h-4 w-4 mr-2" />
              AI Chat
            </TabsTrigger>
            <TabsTrigger value="email">
              <Mail className="h-4 w-4 mr-2" />
              Email Generator
            </TabsTrigger>
            <TabsTrigger value="insights">
              <TrendingUp className="h-4 w-4 mr-2" />
              Lead Scoring
            </TabsTrigger>
          </TabsList>

          <TabsContent value="chat" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>AI Chat Assistant</CardTitle>
                <CardDescription>Ask questions about leads, customers, or get recommendations</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="h-[400px] overflow-y-auto space-y-4 p-4 border rounded-lg bg-muted/20">
                  {chatMessages.map((message, index) => (
                    <div key={index} className={`flex ${message.role === "user" ? "justify-end" : "justify-start"}`}>
                      <div
                        className={`max-w-[80%] rounded-lg p-3 ${
                          message.role === "user" ? "bg-primary text-primary-foreground" : "bg-muted"
                        }`}
                      >
                        <p className="text-sm">{message.content}</p>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="flex gap-2">
                  <Textarea
                    placeholder="Ask me anything about your leads, customers, or loan recommendations..."
                    value={chatInput}
                    onChange={(e) => setChatInput(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" && !e.shiftKey) {
                        e.preventDefault()
                        handleChatSend()
                      }
                    }}
                    className="min-h-[60px]"
                  />
                  <Button onClick={handleChatSend} size="icon" className="h-[60px] w-[60px]">
                    <Send className="h-4 w-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="email" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>AI Email Generator</CardTitle>
                <CardDescription>Generate professional emails for leads and customers</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label>Email Purpose</Label>
                  <Textarea
                    placeholder="E.g., Follow up on loan application, Thank you email, Meeting request..."
                    value={emailPrompt}
                    onChange={(e) => setEmailPrompt(e.target.value)}
                    className="min-h-[80px]"
                  />
                </div>
                <Button onClick={generateEmail} className="w-full">
                  <Sparkles className="h-4 w-4 mr-2" />
                  Generate Email
                </Button>

                {generatedEmail && (
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <Label>Generated Email</Label>
                      <div className="flex gap-2">
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => navigator.clipboard.writeText(generatedEmail)}
                        >
                          <Copy className="h-4 w-4 mr-2" />
                          Copy
                        </Button>
                        <Button size="sm" variant="outline" onClick={generateEmail}>
                          <RefreshCw className="h-4 w-4 mr-2" />
                          Regenerate
                        </Button>
                      </div>
                    </div>
                    <Textarea
                      value={generatedEmail}
                      onChange={(e) => setGeneratedEmail(e.target.value)}
                      className="min-h-[300px] font-mono text-sm"
                    />
                    <Button className="w-full">
                      <Mail className="h-4 w-4 mr-2" />
                      Send Email
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="insights" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>AI Lead Scoring</CardTitle>
                <CardDescription>AI-powered analysis of lead quality and conversion probability</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {leadScores.map((lead) => (
                  <div key={lead.name} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="space-y-1">
                      <p className="font-medium">{lead.name}</p>
                      <p className="text-sm text-muted-foreground">{lead.reason}</p>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="text-right">
                        <p className="text-2xl font-bold">{lead.score}</p>
                        <p className="text-xs text-muted-foreground">Score</p>
                      </div>
                      <Badge variant={lead.score >= 85 ? "default" : lead.score >= 75 ? "secondary" : "outline"}>
                        {lead.score >= 85 ? "Hot" : lead.score >= 75 ? "Warm" : "Cold"}
                      </Badge>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Quick Insights</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-start gap-3 p-3 bg-blue-50 rounded-lg">
                  <Zap className="h-5 w-5 text-blue-600 mt-0.5" />
                  <div>
                    <p className="font-medium text-sm">Best Time to Contact</p>
                    <p className="text-sm text-muted-foreground">
                      Tuesday-Thursday, 10 AM - 2 PM shows highest response rates
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3 p-3 bg-green-50 rounded-lg">
                  <TrendingUp className="h-5 w-5 text-green-600 mt-0.5" />
                  <div>
                    <p className="font-medium text-sm">Conversion Prediction</p>
                    <p className="text-sm text-muted-foreground">
                      Your current pipeline has a 68% predicted conversion rate
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3 p-3 bg-purple-50 rounded-lg">
                  <FileText className="h-5 w-5 text-purple-600 mt-0.5" />
                  <div>
                    <p className="font-medium text-sm">Top Performing Approach</p>
                    <p className="text-sm text-muted-foreground">
                      Personalized emails with case studies have 45% higher engagement
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </ProtectedLayout>
  )
}
