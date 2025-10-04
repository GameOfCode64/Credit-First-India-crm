"use client"

import { useState } from "react"
import { ProtectedLayout } from "@/components/protected-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Progress } from "@/components/ui/progress"
import { Search, DollarSign, TrendingUp, Clock, CheckCircle2 } from "lucide-react"

export default function LoansPage() {
  const [searchQuery, setSearchQuery] = useState("")

  const loanApplications = [
    {
      id: 1,
      customer: "Acme Corporation",
      loanType: "Business Loan",
      amount: "$50,000",
      status: "Approved",
      applicationDate: "2024-03-01",
      approvalDate: "2024-03-15",
      progress: 100,
      interestRate: "8.5%",
      term: "5 years",
    },
    {
      id: 2,
      customer: "Tech Startup Inc",
      loanType: "Equipment Financing",
      amount: "$25,000",
      status: "In Review",
      applicationDate: "2024-03-10",
      approvalDate: null,
      progress: 60,
      interestRate: "7.2%",
      term: "3 years",
    },
    {
      id: 3,
      customer: "Small Business Co",
      loanType: "Working Capital",
      amount: "$15,000",
      status: "Pending Documents",
      applicationDate: "2024-03-05",
      approvalDate: null,
      progress: 40,
      interestRate: "9.0%",
      term: "2 years",
    },
    {
      id: 4,
      customer: "Innovation Labs",
      loanType: "Business Loan",
      amount: "$75,000",
      status: "In Review",
      applicationDate: "2024-03-12",
      approvalDate: null,
      progress: 50,
      interestRate: "8.0%",
      term: "7 years",
    },
    {
      id: 5,
      customer: "Global Solutions Ltd",
      loanType: "Commercial Real Estate",
      amount: "$200,000",
      status: "Approved",
      applicationDate: "2024-02-15",
      approvalDate: "2024-03-10",
      progress: 100,
      interestRate: "6.5%",
      term: "15 years",
    },
  ]

  const filteredLoans = loanApplications.filter(
    (loan) =>
      loan.customer.toLowerCase().includes(searchQuery.toLowerCase()) ||
      loan.loanType.toLowerCase().includes(searchQuery.toLowerCase()) ||
      loan.status.toLowerCase().includes(searchQuery.toLowerCase()),
  )

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Approved":
        return "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200"
      case "In Review":
        return "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200"
      case "Pending Documents":
        return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200"
      case "Rejected":
        return "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200"
      default:
        return ""
    }
  }

  const totalAmount = loanApplications.reduce(
    (sum, loan) => sum + Number.parseFloat(loan.amount.replace(/[$,]/g, "")),
    0,
  )
  const approvedLoans = loanApplications.filter((l) => l.status === "Approved")
  const approvedAmount = approvedLoans.reduce(
    (sum, loan) => sum + Number.parseFloat(loan.amount.replace(/[$,]/g, "")),
    0,
  )

  return (
    <ProtectedLayout allowedRoles={["employee"]} title="Loan Applications">
      <div className="space-y-6">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Loan Applications</h2>
          <p className="text-muted-foreground">Track and manage customer loan applications</p>
        </div>

        <div className="grid gap-4 md:grid-cols-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Applications</CardTitle>
              <DollarSign className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{loanApplications.length}</div>
              <p className="text-xs text-muted-foreground mt-1">${(totalAmount / 1000).toFixed(0)}K total value</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Approved</CardTitle>
              <CheckCircle2 className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{approvedLoans.length}</div>
              <p className="text-xs text-muted-foreground mt-1">${(approvedAmount / 1000).toFixed(0)}K approved</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">In Review</CardTitle>
              <Clock className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {loanApplications.filter((l) => l.status === "In Review").length}
              </div>
              <p className="text-xs text-muted-foreground mt-1">Pending approval</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Avg. Interest Rate</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">7.8%</div>
              <p className="text-xs text-muted-foreground mt-1">Across all loans</p>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>All Loan Applications</CardTitle>
            <CardDescription>View and track customer loan applications</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="mb-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  placeholder="Search by customer, loan type, or status..."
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
                    <TableHead>Customer</TableHead>
                    <TableHead>Loan Type</TableHead>
                    <TableHead>Amount</TableHead>
                    <TableHead>Interest Rate</TableHead>
                    <TableHead>Term</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Progress</TableHead>
                    <TableHead>Application Date</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredLoans.map((loan) => (
                    <TableRow key={loan.id}>
                      <TableCell className="font-medium">{loan.customer}</TableCell>
                      <TableCell>{loan.loanType}</TableCell>
                      <TableCell className="font-semibold">{loan.amount}</TableCell>
                      <TableCell>{loan.interestRate}</TableCell>
                      <TableCell>{loan.term}</TableCell>
                      <TableCell>
                        <Badge variant="secondary" className={getStatusColor(loan.status)}>
                          {loan.status}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Progress value={loan.progress} className="w-16" />
                          <span className="text-xs text-muted-foreground">{loan.progress}%</span>
                        </div>
                      </TableCell>
                      <TableCell>{new Date(loan.applicationDate).toLocaleDateString()}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>
      </div>
    </ProtectedLayout>
  )
}
