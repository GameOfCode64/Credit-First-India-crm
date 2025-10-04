"use client"

import { ProtectedLayout } from "@/components/protected-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { DollarSign, TrendingUp, Target, Award } from "lucide-react"
import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis, Tooltip, CartesianGrid } from "recharts"

export default function CommissionPage() {
  const monthlyData = [
    { month: "Jan", commission: 2400 },
    { month: "Feb", commission: 3200 },
    { month: "Mar", commission: 2800 },
    { month: "Apr", commission: 3600 },
    { month: "May", commission: 4200 },
    { month: "Jun", commission: 3800 },
  ]

  const commissionBreakdown = [
    {
      id: 1,
      customer: "Acme Corporation",
      loanAmount: "$50,000",
      commissionRate: "2.5%",
      commission: "$1,250",
      status: "Paid",
      date: "2024-03-15",
    },
    {
      id: 2,
      customer: "Tech Startup Inc",
      loanAmount: "$25,000",
      commissionRate: "2.0%",
      commission: "$500",
      status: "Pending",
      date: "2024-03-18",
    },
    {
      id: 3,
      customer: "Global Solutions Ltd",
      loanAmount: "$200,000",
      commissionRate: "3.0%",
      commission: "$6,000",
      status: "Paid",
      date: "2024-03-10",
    },
    {
      id: 4,
      customer: "Small Business Co",
      loanAmount: "$15,000",
      commissionRate: "2.0%",
      commission: "$300",
      status: "Processing",
      date: "2024-03-20",
    },
  ]

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Paid":
        return "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200"
      case "Pending":
        return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200"
      case "Processing":
        return "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200"
      default:
        return ""
    }
  }

  const totalCommission = commissionBreakdown.reduce(
    (sum, item) => sum + Number.parseFloat(item.commission.replace(/[$,]/g, "")),
    0,
  )
  const paidCommission = commissionBreakdown
    .filter((item) => item.status === "Paid")
    .reduce((sum, item) => sum + Number.parseFloat(item.commission.replace(/[$,]/g, "")), 0)
  const monthlyTarget = 5000
  const currentMonth = 4200
  const targetProgress = (currentMonth / monthlyTarget) * 100

  return (
    <ProtectedLayout allowedRoles={["employee"]} title="Commission Tracking">
      <div className="space-y-6">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Commission Tracking</h2>
          <p className="text-muted-foreground">Track your earnings and performance</p>
        </div>

        <div className="grid gap-4 md:grid-cols-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Earned</CardTitle>
              <DollarSign className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">${totalCommission.toLocaleString()}</div>
              <p className="text-xs text-muted-foreground mt-1">All time</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">This Month</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">${currentMonth.toLocaleString()}</div>
              <p className="text-xs text-muted-foreground mt-1">+15% from last month</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Paid Out</CardTitle>
              <Award className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">${paidCommission.toLocaleString()}</div>
              <p className="text-xs text-muted-foreground mt-1">Received</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Monthly Target</CardTitle>
              <Target className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{targetProgress.toFixed(0)}%</div>
              <Progress value={targetProgress} className="mt-2" />
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Commission Trend</CardTitle>
            <CardDescription>Your monthly commission earnings</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={monthlyData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="commission" fill="hsl(var(--primary))" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Commission Breakdown</CardTitle>
            <CardDescription>Detailed view of your commission earnings</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="rounded-md border">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Customer</TableHead>
                    <TableHead>Loan Amount</TableHead>
                    <TableHead>Commission Rate</TableHead>
                    <TableHead>Commission</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Date</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {commissionBreakdown.map((item) => (
                    <TableRow key={item.id}>
                      <TableCell className="font-medium">{item.customer}</TableCell>
                      <TableCell>{item.loanAmount}</TableCell>
                      <TableCell>{item.commissionRate}</TableCell>
                      <TableCell className="font-semibold">{item.commission}</TableCell>
                      <TableCell>
                        <Badge variant="secondary" className={getStatusColor(item.status)}>
                          {item.status}
                        </Badge>
                      </TableCell>
                      <TableCell>{new Date(item.date).toLocaleDateString()}</TableCell>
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
