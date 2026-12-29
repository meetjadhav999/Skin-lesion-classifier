import { AppProvider, useApp } from './context/AppContext.jsx'
import Header from './components/common/Header.jsx'
import Footer from './components/common/Footer.jsx'
import Toast from './components/common/Toast.jsx'
import AuthModal from './components/common/AuthModal.jsx'
import HomePage from './pages/HomePage.jsx'
import UploadPage from './pages/UploadPage.jsx'
import DashboardPage from './pages/DashboardPage.jsx'
import HistoryPage from './pages/HistoryPage.jsx'

const PAGES = {
  home: HomePage,
  upload: UploadPage,
  dashboard: DashboardPage,
  history: HistoryPage,
}

function AppShell() {
  const { page } = useApp()
  const CurrentPage = PAGES[page] ?? HomePage

  return (
    <>
      <Header />
      <main>
        <CurrentPage />
      </main>
      <Footer />
      <AuthModal />
      <Toast />
    </>
  )
}

export default function App() {
  return (
    <AppProvider>
      <AppShell />
    </AppProvider>
  )
}
