"use client"

import { ProtectedLayout } from "@/components/protected-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Search, Download } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function AdminAuditLogs() {
  const logs = [
    {
      id: 1,
      timestamp: "2024-06-15 14:32:15",
      user: "admin@financecrm.com",
      action: "User Created",
      details: "Created new user: sarah.johnson@company.com",
      type: "create",
      ip: "192.168.1.100",
    },
    {
      id: 2,
      timestamp: "2024-06-15 14:28:42",
      user: "manager@financecrm.com",
      action: "Lead Updated",
      details: "Updated lead status: ABC Corp to Qualified",
      type: "update",
      ip: "192.168.1.105",
    },
    {
      id: 3,
      timestamp: "2024-06-15 14:15:33",
      user: "admin@financecrm.com",
      action: "Settings Changed",
      details: "Modified security settings: 2FA enabled",
      type: "update",
      ip: "192.168.1.100",
    },
    {
      id: 4,
      timestamp: "2024-06-15 13:45:21",
      user: "employee@financecrm.com",
      action: "Document Uploaded",
      details: "Uploaded: contract_ABC_Corp.pdf",
      type: "create",
      ip: "192.168.1.112",
    },
    {
      id: 5,
      timestamp: "2024-06-15 13:22:18",
      user: "admin@financecrm.com",
      action: "User Deleted",
      details: "Deleted user: old.user@company.com",
      type: "delete",
      ip: "192.168.1.100",
    },
    {
      id: 6,
      timestamp: "2024-06-15 12:58:09",
      user: "manager@financecrm.com",
      action: "Report Generated",
      details: "Generated Q2 Performance Report",
      type: "read",
      ip: "192.168.1.105",
    },
  ]

  const getActionBadge = (type: string) => {
    switch (type) {
      case "create":
        return <Badge className="bg-green-100 text-green-700">Create</Badge>
      case "update":
        return <Badge className="bg-blue-100 text-blue-700">Update</Badge>
      case "delete":
        return <Badge className="bg-red-100 text-red-700">Delete</Badge>
      case "read":
        return <Badge className="bg-gray-100 text-gray-700">Read</Badge>
      default:
        return <Badge variant="secondary">{type}</Badge>
    }
  }

  return (
    <ProtectedLayout allowedRoles={["admin"]} title="Audit Logs">
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-3xl font-bold tracking-tight">Audit Logs</h2>
            <p className="text-muted-foreground">Track all system activities and changes</p>
          </div>
          <Button variant="outline">
            <Download className="h-4 w-4 mr-2" />
            Export Logs
          </Button>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Activity Log</CardTitle>
            <CardDescription>Complete history of system events</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input placeholder="Search logs..." className="pl-9" />
              </div>
              <Select defaultValue="all">
                <SelectTrigger className="w-[180px]">
                  <SelectValue placeholder="Filter by type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Actions</SelectItem>
                  <SelectItem value="create">Create</SelectItem>
                  <SelectItem value="update">Update</SelectItem>
                  <SelectItem value="delete">Delete</SelectItem>
                  <SelectItem value="read">Read</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="rounded-md border">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Timestamp</TableHead>
                    <TableHead>User</TableHead>
                    <TableHead>Action</TableHead>
                    <TableHead>Details</TableHead>
                    <TableHead>Type</TableHead>
                    <TableHead>IP Address</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {logs.map((log) => (
                    <TableRow key={log.id}>
                      <TableCell className="font-mono text-xs">{log.timestamp}</TableCell>
                      <TableCell className="text-sm">{log.user}</TableCell>
                      <TableCell className="font-medium">{log.action}</TableCell>
                      <TableCell className="text-sm text-muted-foreground">{log.details}</TableCell>
                      <TableCell>{getActionBadge(log.type)}</TableCell>
                      <TableCell className="font-mono text-xs">{log.ip}</TableCell>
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
