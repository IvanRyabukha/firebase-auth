import { Outlet } from "react-router-dom"
import { Header } from "./components/header/Header"

function App() {
  return (
    <div className="d-flex flex-column min-vh-100">
      <Header />
      <Outlet />
    </div>
  )
}

export default App
