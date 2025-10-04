"use client";

import { useAuth } from "@/lib/auth-context";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarGroupContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarHeader,
  SidebarFooter,
  SidebarSeparator,
} from "@/components/ui/sidebar";
import {
  LayoutDashboard,
  Users,
  Target,
  Mail,
  Clock,
  BarChart3,
  Settings,
  ChevronUp,
  User2,
  CreditCard,
  Bell,
  LogOut,
  CheckSquare,
  FileText,
  DollarSign,
  Sparkles,
  Calendar,
  Phone,
  Kanban,
} from "lucide-react";
import Link from "next/link";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

export function AppSidebar() {
  const { user, logout } = useAuth();

  const getNavigationItems = () => {
    if (user?.role === "admin") {
      return {
        main: [
          {
            title: "Dashboard",
            href: "/admin/dashboard",
            icon: LayoutDashboard,
          },
        ],
        sections: [
          {
            label: "Management",
            items: [
              { title: "Users", href: "/admin/users", icon: Users },
              { title: "Reports", href: "/admin/reports", icon: BarChart3 },
            ],
          },
          {
            label: "System",
            items: [
              {
                title: "Advanced Analytics",
                href: "/admin/analytics",
                icon: BarChart3,
              },
              {
                title: "Audit Logs",
                href: "/admin/audit-logs",
                icon: FileText,
              },
              { title: "Settings", href: "/admin/settings", icon: Settings },
              {
                title: "Announcements",
                href: "/admin/announcements",
                icon: Bell,
              },
            ],
          },
        ],
      };
    }

    if (user?.role === "manager") {
      return {
        main: [
          {
            title: "Dashboard",
            href: "/manager/dashboard",
            icon: LayoutDashboard,
          },
        ],
        sections: [
          {
            label: "Team Management",
            items: [
              { title: "Leads", href: "/manager/leads", icon: Target },
              { title: "Team", href: "/manager/team", icon: Users },
              {
                title: "Pipeline Board",
                href: "/manager/pipeline",
                icon: Kanban,
              },
            ],
          },
          {
            label: "Analytics & Planning",
            items: [
              {
                title: "Analytics",
                href: "/manager/analytics",
                icon: BarChart3,
              },
              {
                title: "Goals & Targets",
                href: "/manager/goals",
                icon: Target,
              },
              { title: "Calendar", href: "/manager/calendar", icon: Calendar },
            ],
          },
        ],
      };
    }

    if (user?.role === "employee") {
      return {
        main: [
          {
            title: "Dashboard",
            href: "/employee/dashboard",
            icon: LayoutDashboard,
          },
        ],
        sections: [
          {
            label: "Sales & Leads",
            items: [
              { title: "My Leads", href: "/employee/leads", icon: Target },
              {
                title: "Pipeline Board",
                href: "/employee/pipeline",
                icon: Kanban,
              },
              { title: "Customers", href: "/employee/customers", icon: Users },
              {
                title: "Loan Applications",
                href: "/employee/loans",
                icon: CreditCard,
              },
            ],
          },
          {
            label: "Communication",
            items: [
              { title: "Emails", href: "/employee/emails", icon: Mail },
              { title: "Call Logs", href: "/employee/calls", icon: Phone },
              { title: "Calendar", href: "/employee/calendar", icon: Calendar },
            ],
          },
          {
            label: "Work Management",
            items: [
              { title: "Tasks", href: "/employee/tasks", icon: CheckSquare },
              {
                title: "Documents",
                href: "/employee/documents",
                icon: FileText,
              },
            ],
          },
          {
            label: "AI & Insights",
            items: [
              {
                title: "AI Assistant",
                href: "/employee/ai-assistant",
                icon: Sparkles,
              },
              {
                title: "Notifications",
                href: "/employee/notifications",
                icon: Bell,
              },
            ],
          },
          {
            label: "Personal",
            items: [
              {
                title: "Attendance",
                href: "/employee/attendance",
                icon: Clock,
              },
              {
                title: "Commission",
                href: "/employee/commission",
                icon: DollarSign,
              },
            ],
          },
        ],
      };
    }

    return { main: [], sections: [] };
  };

  const navigation = getNavigationItems();

  return (
    <Sidebar>
      <SidebarHeader className="border-b border-sidebar-border">
        <div className="flex items-center gap-2 px-4 py-3">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-sidebar-primary text-sidebar-primary-foreground">
            <CreditCard className="h-4 w-4" />
          </div>
          <div className="flex flex-col">
            <span className="text-sm font-semibold">Credit First CRM</span>
            <span className="text-xs text-sidebar-foreground/60">
              Business Suite
            </span>
          </div>
        </div>
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenu>
              {navigation.main.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild>
                    <Link href={item.href}>
                      <item.icon className="h-4 w-4" />
                      <span>{item.title}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        {navigation.sections.map((section, index) => (
          <div key={section.label}>
            <SidebarSeparator />
            <SidebarGroup>
              <SidebarGroupLabel>{section.label}</SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenu>
                  {section.items.map((item) => (
                    <SidebarMenuItem key={item.title}>
                      <SidebarMenuButton asChild>
                        <Link href={item.href}>
                          <item.icon className="h-4 w-4" />
                          <span>{item.title}</span>
                        </Link>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  ))}
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>
          </div>
        ))}

        <SidebarSeparator />

        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton asChild>
                  <Link href="/settings">
                    <Settings className="h-4 w-4" />
                    <span>Settings</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter className="border-t border-sidebar-border">
        <SidebarMenu>
          <SidebarMenuItem>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <SidebarMenuButton className="h-12">
                  <Avatar className="h-8 w-8">
                    <AvatarImage src="/placeholder.jpeg" />
                    <AvatarFallback>
                      {user?.name.substring(0, 2).toUpperCase()}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex flex-col items-start text-left">
                    <span className="text-sm font-medium">{user?.name}</span>
                    <span className="text-xs text-sidebar-foreground/60 capitalize">
                      {user?.role}
                    </span>
                  </div>
                  <ChevronUp className="ml-auto h-4 w-4" />
                </SidebarMenuButton>
              </DropdownMenuTrigger>
              <DropdownMenuContent side="top" align="end" className="w-56">
                <DropdownMenuLabel>My Account</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem>
                  <User2 className="mr-2 h-4 w-4" />
                  <span>Profile</span>
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <Bell className="mr-2 h-4 w-4" />
                  <span>Notifications</span>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={logout} className="text-destructive">
                  <LogOut className="mr-2 h-4 w-4" />
                  <span>Log out</span>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  );
}
