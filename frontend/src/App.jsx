
import Dashboard from "./pages/Dashboard"
import Assets from "./pages/Assets"
import { useState } from "react"

function App(){
  const [currentPage, setCurrentPage] = useState('home');
  const [userAccounts, setUserAccounts] = useState([]);

  return(
    <div style={{ backgroundColor: '#0f0f0f', minHeight: '100vh' }}>
      {currentPage === 'home' ? (
        <Dashboard userAccounts={userAccounts} onNavigate={setCurrentPage} />
      ) : (
        <Assets userAccounts={userAccounts} setUserAccounts={setUserAccounts} onNavigate={setCurrentPage} />
      )}
    </div>
  )
}

export default App
