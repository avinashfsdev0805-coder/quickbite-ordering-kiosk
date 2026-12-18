
import { useState } from 'react'

import Header from './components/Header'
import Sidebar from './components/Sidebar'

import MenuPage from './pages/MenuPage'
import MyOrdersPage from './pages/MyOrdersPage'

import './App.css'

function App() {
  const [activePage, setActivePage] = useState('menu')
  const [isSidebarOpen, setIsSidebarOpen] = useState(false)

  function handleNavigation(page: string) {
    setActivePage(page)
    setIsSidebarOpen(false)
  }

  function renderPage() {
    if (activePage === 'orders') {
      return <MyOrdersPage />
    }

    return <MenuPage />
  }

  return (
    <div className="customer-app">
      <Header
        onMenuToggle={() => setIsSidebarOpen((previous) => !previous)}
      />

      <div className="customer-layout">
        <Sidebar
          activePage={activePage}
          onNavigate={handleNavigation}
          isOpen={isSidebarOpen}
        />

        {isSidebarOpen && (
          <div
            className="sidebar-overlay"
            onClick={() => setIsSidebarOpen(false)}
          />
        )}

        <main className="customer-main">
          {renderPage()}
        </main>
      </div>
    </div>
  )
}

export default App
