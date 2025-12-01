import { BookOpen, Users, ClipboardCheck, FileText, Calendar } from "lucide-react"

export const teacherMenu = [
  { label: "Dashboard", href: "/teacher/dashboard", icon: BookOpen },
  { label: "My Classes", href: "/teacher/classes", icon: Users },
  { label: "Grades", href: "/teacher/grades", icon: ClipboardCheck },
  { label: "Attendance", href: "/teacher/attendance", icon: Calendar },
  { label: "Class Documents", href: "/teacher/documents", icon: FileText }
]
