import { Users, BookOpen, GraduationCap, Receipt, Calendar, FileText } from "lucide-react"

export const adminMenu = [
  { label: "Dashboard", href: "/admin/dashboard", icon: Users },
  { label: "Students", href: "/admin/students", icon: GraduationCap },
  { label: "Teachers", href: "/admin/teachers", icon: Users },
  { label: "Classes", href: "/admin/classes", icon: BookOpen },
  { label: "Enrollment", href: "/admin/enrollment", icon: FileText },
  { label: "Billing", href: "/admin/billing", icon: Receipt },
  { label: "Schedule", href: "/admin/schedule", icon: Calendar }
]
