import { createContext, useContext, useState } from "react"

type DashboardType = "developer" | "designer"

type DashboardContextType = {
  mode: DashboardType
  setMode: (mode: DashboardType) => void
  toggleMode: () => void
}

const DashboardContext = createContext<DashboardContextType | undefined>(undefined)

export function DashboardProvider({ children }: { children: React.ReactNode }) {
  const [mode, setMode] = useState<DashboardType>("developer")

  const toggleMode = () => {
    setMode((prev) => (prev === "developer" ? "designer" : "developer"))
  }

  return (
    <DashboardContext.Provider value={{ mode, setMode, toggleMode }}>
      {children}
    </DashboardContext.Provider>
  )
}

export function useDashboard() {
  const context = useContext(DashboardContext)
  if (context === undefined) {
    throw new Error("useDashboard must be used within a DashboardProvider")
  }
  return context
}
