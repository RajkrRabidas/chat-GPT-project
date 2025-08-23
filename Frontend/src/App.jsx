import './App.css'
import AppRoutes from './routes/AppRoutes'
import ThemeToggle from './components/ThemeToggle'

function App(){
  return (
    <div className="app-root">
      <header className="topbar">
        <div className="container topbar-inner">
          <div className="brand">MyApp</div>
          <div className="top-actions">
            <ThemeToggle />
          </div>
        </div>
      </header>

      <main className="container">
        <AppRoutes />
      </main>
    </div>
  )
}

export default App
