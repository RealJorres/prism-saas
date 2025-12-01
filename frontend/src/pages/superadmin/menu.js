import { Building, Users, Shield, BookOpen, Settings } from "lucide-react"

export const superAdminMenu = [
  { label: "Dashboard", href: "/superadmin/dashboard", icon: Building },
  { label: "Schools", href: "/superadmin/schools", icon: Building },
  { label: "Users", href: "/superadmin/users", icon: Users },
  { label: "System Roles", href: "/superadmin/roles", icon: Shield },
  { label: "Reports", href: "/superadmin/reports", icon: BookOpen },
  { label: "System Settings", href: "/superadmin/settings", icon: Settings }
]