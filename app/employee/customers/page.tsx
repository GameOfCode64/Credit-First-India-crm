"use client"

import { useState } from "react"
import { ProtectedLayout } from "@/components/protected-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Search, DollarSign } from "lucide-react"

export default function CustomersPage() {
  const [searchQuery, setSearchQuery] = useState("")

  const customers = [
    {
      id: 1,
      name: "John Smith",
      email: "john.smith@email.com",
      loanAmount: 50000,
      emiStatus: "Active",
      nextEmi: "2025-04-15",
      remainingAmount: 35000,
    },
    {
      id: 2,
      name: "Jane Doe",
      email: "jane.doe@email.com",
      loanAmount: 75000,
      emiStatus: "Active",
      nextEmi: "2025-04-20",
      remainingAmount: 60000,
    },
    {
      id: 3,
      name: "Robert Johnson",
      email: "robert.j@email.com",
      loanAmount: 100000,
      emiStatus: "Pending",
      nextEmi: "2025-04-10",
      remainingAmount: 85000,
    },
    {
      id: 4,
      name: "Maria Garcia",
      email: "maria.g@email.com",
      loanAmount: 30000,
      emiStatus: "Active",
      nextEmi: "2025-04-18",
      remainingAmount: 15000,
    },
    {
      id: 5,
      name: "David Lee",
      email: "david.lee@email.com",
      loanAmount: 45000,
      emiStatus: "Closed",
      nextEmi: "-",
      remainingAmount: 0,
    },
    {
      id: 6,
      name: "Sarah Wilson",
      email: "sarah.w@email.com",
      loanAmount: 60000,
      emiStatus: "Pending",
      nextEmi: "2025-04-12",
      remainingAmount: 55000,
    },
  ]

  const getStatusBadgeColor = (status: string) => {
    switch (status) {
      case "Active":
        return "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200"
      case "Pending":
        return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200"
      case "Closed":
        return "bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-200"
      default:
        return ""
    }
  }

  const filterCustomers = (status?: string) => {
    let filtered = customers
    if (status) {
      filtered = filtered.filter((c) => c.emiStatus === status)
    }
    if (searchQuery) {
      filtered = filtered.filter(
        (c) =>
          c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          c.email.toLowerCase().includes(searchQuery.toLowerCase()),
      )
    }
    return filtered
  }

  return (
    <ProtectedLayout allowedRoles={["employee"]} title="Customer Management">
      <div className="space-y-6">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Customer Management</h2>
          <p className="text-muted-foreground">View and manage your assigned customers</p>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium">Total Customers</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{customers.length}</div>
              <p className="text-xs text-muted-foreground mt-1">Assigned to you</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium">Active Loans</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{customers.filter((c) => c.emiStatus === "Active").length}</div>
              <p className="text-xs text-muted-foreground mt-1">Currently active</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium">Total Loan Value</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                ${customers.reduce((acc, c) => acc + c.loanAmount, 0).toLocaleString()}
              </div>
              <p className="text-xs text-muted-foreground mt-1">Combined portfolio</p>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Customer List</CardTitle>
            <CardDescription>All customers assigned to you</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="mb-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  placeholder="Search customers by name or email..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-9"
                />
              </div>
            </div>

            <Tabs defaultValue="all" className="space-y-4">
              <TabsList>
                <TabsTrigger value="all">All</TabsTrigger>
                <TabsTrigger value="active">Active</TabsTrigger>
                <TabsTrigger value="pending">Pending</TabsTrigger>
                <TabsTrigger value="closed">Closed</TabsTrigger>
              </TabsList>

              <TabsContent value="all">
                <div className="rounded-md border">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Customer Name</TableHead>
                        <TableHead>Email</TableHead>
                        <TableHead>Loan Amount</TableHead>
                        <TableHead>EMI Status</TableHead>
                        <TableHead>Next EMI</TableHead>
                        <TableHead>Remaining</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {filterCustomers().map((customer) => (
                        <TableRow key={customer.id}>
                          <TableCell className="font-medium">{customer.name}</TableCell>
                          <TableCell>{customer.email}</TableCell>
                          <TableCell>
                            <div className="flex items-center gap-1">
                              <DollarSign className="h-3 w-3 text-muted-foreground" />
                              {customer.loanAmount.toLocaleString()}
                            </div>
                          </TableCell>
                          <TableCell>
                            <Badge variant="secondary" className={getStatusBadgeColor(customer.emiStatus)}>
                              {customer.emiStatus}
                            </Badge>
                          </TableCell>
                          <TableCell>{customer.nextEmi}</TableCell>
                          <TableCell>${customer.remainingAmount.toLocaleString()}</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </TabsContent>

              <TabsContent value="active">
                <div className="rounded-md border">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Customer Name</TableHead>
                        <TableHead>Email</TableHead>
                        <TableHead>Loan Amount</TableHead>
                        <TableHead>Next EMI</TableHead>
                        <TableHead>Remaining</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {filterCustomers("Active").map((customer) => (
                        <TableRow key={customer.id}>
                          <TableCell className="font-medium">{customer.name}</TableCell>
                          <TableCell>{customer.email}</TableCell>
                          <TableCell>${customer.loanAmount.toLocaleString()}</TableCell>
                          <TableCell>{customer.nextEmi}</TableCell>
                          <TableCell>${customer.remainingAmount.toLocaleString()}</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </TabsContent>

              <TabsContent value="pending">
                <div className="rounded-md border">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Customer Name</TableHead>
                        <TableHead>Email</TableHead>
                        <TableHead>Loan Amount</TableHead>
                        <TableHead>Next EMI</TableHead>
                        <TableHead>Remaining</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {filterCustomers("Pending").map((customer) => (
                        <TableRow key={customer.id}>
                          <TableCell className="font-medium">{customer.name}</TableCell>
                          <TableCell>{customer.email}</TableCell>
                          <TableCell>${customer.loanAmount.toLocaleString()}</TableCell>
                          <TableCell>{customer.nextEmi}</TableCell>
                          <TableCell>${customer.remainingAmount.toLocaleString()}</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </TabsContent>

              <TabsContent value="closed">
                <div className="rounded-md border">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Customer Name</TableHead>
                        <TableHead>Email</TableHead>
                        <TableHead>Loan Amount</TableHead>
                        <TableHead>Status</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {filterCustomers("Closed").map((customer) => (
                        <TableRow key={customer.id}>
                          <TableCell className="font-medium">{customer.name}</TableCell>
                          <TableCell>{customer.email}</TableCell>
                          <TableCell>${customer.loanAmount.toLocaleString()}</TableCell>
                          <TableCell>
                            <Badge variant="secondary" className={getStatusBadgeColor(customer.emiStatus)}>
                              Paid in Full
                            </Badge>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      </div>
    </ProtectedLayout>
  )
}
