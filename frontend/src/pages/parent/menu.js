import { BookOpen, ClipboardCheck, Calendar, FileText, Users } from "lucide-react"

export const parentMenu = [
  { label: "Dashboard", href: "/parent/dashboard", icon: Users },
  { label: "Children Grades", href: "/parent/grades", icon: ClipboardCheck },
  { label: "Attendance", href: "/parent/attendance", icon: Calendar },
  { label: "Documents", href: "/parent/documents", icon: FileText },
  { label: "Progress Reports", href: "/parent/progress", icon: BookOpen }
]
