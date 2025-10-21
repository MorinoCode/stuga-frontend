import { Routes, Route, Link, useLocation, Navigate } from 'react-router-dom'
import Home from './pages/Home.jsx'
import Friends from './pages/Friends.jsx'
import About from './pages/About.jsx'
import Split from './pages/Split.jsx'
import Login from './pages/Login.jsx'
import Register from './pages/Register.jsx'
import Navbar from './components/Navbar.jsx'
import { AuthProvider, useAuth } from './contexts/AuthContext.jsx'

function Private({children}){
  const { user } = useAuth()
  return user ? children : <Navigate to="/login" replace />
}

export default function App(){
  return (
    <AuthProvider>
      <div>
        <Navbar />
        <div className="container">
          <Routes>
            <Route path="/login" element={<Login/>} />
            <Route path="/register" element={<Register/>} />
            <Route path="/" element={<Private><Home/></Private>} />
            <Route path="/friends" element={<Private><Friends/></Private>} />
            <Route path="/about" element={<Private><About/></Private>} />
            <Route path="/split" element={<Private><Split/></Private>} />
          </Routes>
        </div>
      </div>
    </AuthProvider>
  )
}