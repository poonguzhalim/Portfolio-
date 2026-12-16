import { Briefcase, BarChart3, Code2, Wrench, ShieldCheck, CalendarDays, LineChart, ScanLine, Circle } from 'lucide-react'
// Register any icon name used in data.js here.
const icons = { Briefcase, BarChart3, Code2, Wrench, ShieldCheck, CalendarDays, LineChart, ScanLine }
export default function Icon({ name, size = 20, ...rest }) {
  const C = icons[name] || Circle
  return <C size={size} aria-hidden="true" {...rest} />
}
