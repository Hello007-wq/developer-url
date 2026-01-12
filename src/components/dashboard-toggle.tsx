import { Code, PenTool } from "lucide-react"
import { useDashboard } from "@/hooks/use-dashboard"
import { cn } from "@/lib/utils"
import { motion } from "framer-motion"

export function DashboardToggle() {
  const { mode, setMode } = useDashboard()

  return (
    <div className="relative flex items-center p-1 bg-muted rounded-full">
      <div className="relative flex items-center">
        {/* Sliding Background */}
        <motion.div
          className={cn(
            "absolute inset-0 rounded-full bg-background shadow-sm border border-border/50",
            mode === "developer" ? "w-1/2 left-0" : "w-1/2 left-1/2"
          )}
          layoutId="active-dashboard-bg"
          transition={{ type: "spring", stiffness: 300, damping: 30 }}
        />
        
        {/* Developer Button */}
        <button
          onClick={() => setMode("developer")}
          className={cn(
            "relative z-10 flex items-center justify-center gap-2 px-4 py-2 text-sm font-medium transition-colors rounded-full w-32",
            mode === "developer" ? "text-foreground" : "text-muted-foreground hover:text-foreground"
          )}
        >
          <Code className="w-4 h-4" />
          <span>Dev</span>
        </button>

        {/* Designer Button */}
        <button
          onClick={() => setMode("designer")}
          className={cn(
            "relative z-10 flex items-center justify-center gap-2 px-4 py-2 text-sm font-medium transition-colors rounded-full w-32",
            mode === "designer" ? "text-foreground" : "text-muted-foreground hover:text-foreground"
          )}
        >
          <PenTool className="w-4 h-4" />
          <span>Design</span>
        </button>
      </div>
    </div>
  )
}
