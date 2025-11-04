import React from 'react'
import { useAuth } from './context/AuthContext.jsx'
import TopBanner from './components/TopBanner.jsx'
import LoginButtons from './components/LoginButtons.jsx'
import SearchView from './components/SearchView.jsx'
import HistoryPanel from './components/HistoryPanel.jsx'

export default function App() {
  const { user, refresh } = useAuth()

  return (
    <div className="container">
      <TopBanner />

      {!user && (
        <div className="card">
          <h2>Login to search images</h2>
          <LoginButtons onLoggedIn={refresh} />
        </div>
      )}

      {user && (
        <div className="grid-2">
          <div>
            <SearchView />
          </div>
          <div>
            <HistoryPanel />
          </div>
        </div>
      )}
    </div>
  )
}
