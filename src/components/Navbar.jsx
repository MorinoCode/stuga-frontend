import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import logo from "../assets/logo.png"

const links = [
  {to:'/', label:'صفحه اصلی'},
  {to:'/friends', label:'دوستان'},
  {to:'/about', label:'درباره استوگا'},
  {to:'/split', label:'محاسبه دنگ'}
]

export default function Navbar(){
  const [open, setOpen] = useState(false)
  const { user, logout } = useAuth()

  return (
    <header className="header">
      <div className="container row" style={{justifyContent:'space-between'}}>
        <div className="brand">
          <div className="logo" title="لوگو - اینجا عکس می‌گذارید">
            {user && <img src={logo} style={{width:34,height:34,borderRadius:6,objectFit:'cover'}} alt={user.name} />}
          </div>
          <strong style={{color:'#e5e7eb'}}>Stuga Weekend</strong>
        </div>

        <nav className="nav" aria-label="main">
          {user ? links.map(l => (<Link key={l.to} to={l.to} className="btn" style={{display:'none'}}>{l.label}</Link>)) : null}
        </nav>

        <div style={{display:'flex',gap:10,alignItems:'center'}}>
          {!user ? <Link to="/login" className="btn">ورود / ثبت‌نام</Link> :
            <div className="row" style={{alignItems:'center'}}>
              <div style={{textAlign:'right'}}>
                
                <strong style={{color : "white"}}>{user.name}</strong>
              </div>
              
              <button className="btn" onClick={()=>logout()}>خروج</button>
            </div>
          }
          <button className="hamburger" aria-label="menu" onClick={()=>setOpen(!open)}>
            <span></span><span></span><span></span>
          </button>
        </div>
      </div>
      <div className={open ? 'mobile-menu' : 'mobile-menu hidden'} onClick={()=>setOpen(false)}>
        {user ? links.map(l => (<Link key={l.to} to={l.to} className="btn">{l.label}</Link>)) : <Link to="/login" className="btn">ورود / ثبت‌نام</Link>}
      </div>
    </header>
  )
}