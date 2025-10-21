import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { api } from '../services/api'
import { useAuth } from '../contexts/AuthContext'

export default function Login(){
  const [name, setName] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState(null)
  const nav = useNavigate()
  const { login } = useAuth()

  async function submit(e){
    e.preventDefault()
    setError(null)
    try{
      const res = await api.post('/login', { name, password })
      if(res && res.user){
        login(res.user)
        nav('/')
      }else setError('ورود ناموفق')
    }catch(err){
      setError('خطا در ورود')
    }
  }

  return (
    <div className="grid" style={{maxWidth:540, margin:'20px auto'}}>
      <div className="card">
        <h2>ورود</h2>
        <form onSubmit={submit} className="grid">
          <label>نام
            <input value={name} onChange={e=>setName(e.target.value)} required />
          </label>
          <label>رمز عبور
            <input type="password" value={password} onChange={e=>setPassword(e.target.value)} required />
          </label>
          {error && <small style={{color:'#f87171'}}>{error}</small>}
          <div className="row" style={{justifyContent:'space-between'}}>
            <button className="btn btn-accent" type="submit">ورود</button>
            <Link to="/register" className="btn">ایجاد حساب</Link>
          </div>
        </form>
      </div>
    </div>
  )
}