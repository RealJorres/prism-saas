import { BookOpen, ClipboardCheck, Calendar, FileText, Receipt } from "lucide-react"

export const studentMenu = [
  { label: "Dashboard", href: "/student/dashboard", icon: BookOpen },
  { label: "My Grades", href: "/student/grades", icon: ClipboardCheck },
  { label: "My Classes", href: "/student/classes", icon: Calendar },
  { label: "Documents", href: "/student/documents", icon: FileText },
  { label: "Billing", href: "/student/billing", icon: Receipt }
]
