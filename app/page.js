import { AppProvider } from "./components/AppProvider"
import HomeContent from "./components/Home"

export default function HomePage() {
  return (
    <AppProvider>
      <HomeContent />
    </AppProvider>
  )
}
