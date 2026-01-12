import { ThemeProvider } from "@/components/theme-provider"
import { DashboardProvider } from "@/hooks/use-dashboard"
import { MainLayout } from "@/layouts/main-layout"
import { HomePage } from "@/pages/home-page"

function App() {
  return (
    <ThemeProvider defaultTheme="dark" storageKey="vite-ui-theme">
      <DashboardProvider>
        <MainLayout>
          <HomePage />
        </MainLayout>
      </DashboardProvider>
    </ThemeProvider>
  )
}

export default App
