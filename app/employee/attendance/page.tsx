"use client"

import { useState } from "react"
import { ProtectedLayout } from "@/components/protected-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Clock, LogIn, LogOut, Calendar } from "lucide-react"

export default function AttendancePage() {
  const [isCheckedIn, setIsCheckedIn] = useState(false)
  const [checkInTime, setCheckInTime] = useState<string | null>(null)
  const [checkOutTime, setCheckOutTime] = useState<string | null>(null)

  const attendanceLog = [
    { date: "2025-04-07", checkIn: "09:00 AM", checkOut: "05:30 PM", hours: "8.5", status: "Present" },
    { date: "2025-04-06", checkIn: "09:15 AM", checkOut: "05:45 PM", hours: "8.5", status: "Present" },
    { date: "2025-04-05", checkIn: "09:05 AM", checkOut: "05:20 PM", hours: "8.25", status: "Present" },
    { date: "2025-04-04", checkIn: "09:00 AM", checkOut: "05:00 PM", hours: "8.0", status: "Present" },
    { date: "2025-04-03", checkIn: "09:30 AM", checkOut: "05:30 PM", hours: "8.0", status: "Present" },
  ]

  const handleCheckIn = () => {
    const now = new Date()
    setCheckInTime(now.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" }))
    setIsCheckedIn(true)
  }

  const handleCheckOut = () => {
    const now = new Date()
    setCheckOutTime(now.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" }))
    setIsCheckedIn(false)
  }

  return (
    <ProtectedLayout allowedRoles={["employee"]} title="Attendance">
      <div className="space-y-6">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Attendance</h2>
          <p className="text-muted-foreground">Track your daily check-in and check-out</p>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>Today's Attendance</CardTitle>
              <CardDescription>Check in and out for the day</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-center justify-center">
                <div className="text-center space-y-2">
                  <Clock className="h-16 w-16 mx-auto text-primary" />
                  <div className="text-4xl font-bold">
                    {new Date().toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" })}
                  </div>
                  <p className="text-sm text-muted-foreground">
                    {new Date().toLocaleDateString("en-US", {
                      weekday: "long",
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                    })}
                  </p>
                </div>
              </div>

              <div className="space-y-4">
                {!isCheckedIn && !checkInTime && (
                  <Button onClick={handleCheckIn} className="w-full h-12" size="lg">
                    <LogIn className="mr-2 h-5 w-5" />
                    Check In
                  </Button>
                )}

                {isCheckedIn && (
                  <>
                    <div className="p-4 rounded-lg bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-sm font-medium text-green-900 dark:text-green-100">Checked In</p>
                          <p className="text-xs text-green-700 dark:text-green-300">Started at {checkInTime}</p>
                        </div>
                        <Badge className="bg-green-600">Active</Badge>
                      </div>
                    </div>
                    <Button onClick={handleCheckOut} variant="destructive" className="w-full h-12" size="lg">
                      <LogOut className="mr-2 h-5 w-5" />
                      Check Out
                    </Button>
                  </>
                )}

                {!isCheckedIn && checkInTime && checkOutTime && (
                  <div className="p-4 rounded-lg bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800">
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <p className="text-sm font-medium text-blue-900 dark:text-blue-100">Today's Summary</p>
                        <Badge className="bg-blue-600">Completed</Badge>
                      </div>
                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div>
                          <p className="text-blue-700 dark:text-blue-300">Check In</p>
                          <p className="font-semibold text-blue-900 dark:text-blue-100">{checkInTime}</p>
                        </div>
                        <div>
                          <p className="text-blue-700 dark:text-blue-300">Check Out</p>
                          <p className="font-semibold text-blue-900 dark:text-blue-100">{checkOutTime}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>This Week's Summary</CardTitle>
              <CardDescription>Your attendance overview</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 rounded-lg bg-muted">
                  <div className="flex items-center gap-2 mb-2">
                    <Calendar className="h-4 w-4 text-muted-foreground" />
                    <p className="text-sm font-medium">Days Present</p>
                  </div>
                  <p className="text-2xl font-bold">5/5</p>
                </div>
                <div className="p-4 rounded-lg bg-muted">
                  <div className="flex items-center gap-2 mb-2">
                    <Clock className="h-4 w-4 text-muted-foreground" />
                    <p className="text-sm font-medium">Total Hours</p>
                  </div>
                  <p className="text-2xl font-bold">41.25</p>
                </div>
              </div>

              <div className="space-y-3">
                <p className="text-sm font-medium">Recent Activity</p>
                {attendanceLog.slice(0, 3).map((log, index) => (
                  <div key={index} className="flex items-center justify-between p-3 rounded-lg bg-muted">
                    <div>
                      <p className="text-sm font-medium">{log.date}</p>
                      <p className="text-xs text-muted-foreground">
                        {log.checkIn} - {log.checkOut}
                      </p>
                    </div>
                    <Badge
                      variant="secondary"
                      className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200"
                    >
                      {log.hours}h
                    </Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Attendance History</CardTitle>
            <CardDescription>Your attendance log for the current week</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="rounded-md border">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Date</TableHead>
                    <TableHead>Check In</TableHead>
                    <TableHead>Check Out</TableHead>
                    <TableHead>Hours Worked</TableHead>
                    <TableHead>Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {attendanceLog.map((log, index) => (
                    <TableRow key={index}>
                      <TableCell className="font-medium">{log.date}</TableCell>
                      <TableCell>{log.checkIn}</TableCell>
                      <TableCell>{log.checkOut}</TableCell>
                      <TableCell>{log.hours} hours</TableCell>
                      <TableCell>
                        <Badge
                          variant="secondary"
                          className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200"
                        >
                          {log.status}
                        </Badge>
                      </TableCell>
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
