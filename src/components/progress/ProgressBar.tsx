import { Progress } from "@/components/ui/progress"

interface ProgressBarProps {
  value: number
  label?: string
}

export function ProgressBar({ value, label }: ProgressBarProps) {
  return (
    <div className="w-full flex flex-col gap-2">
      <div className="flex items-center justify-between text-sm">
        <span className="font-medium text-slate-300">{label || "Course Progress"}</span>
        <span className="text-indigo-400 font-semibold">{value}%</span>
      </div>
      <Progress value={value} className="h-2" />
    </div>
  )
}
