import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'

export default function Register() {
  const [name, setName] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState(null)
  const [successMessage, setSuccessMessage] = useState('')
  const nav = useNavigate()
  const { login } = useAuth()

  const BASE_URL = import.meta.env.VITE_API_BASE_URL

  async function submit(e) {
    e.preventDefault()
    setError(null)
    setSuccessMessage('')

    try {
      const res = await fetch(`${BASE_URL}/signup`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          password,
        })
      })

      const data = await res.json()

      if (!res.ok) {
        throw new Error(data?.error || 'خطا در ثبت‌نام')
      }

      if (data && data.user) {
        setSuccessMessage('ثبت‌نام با موفقیت انجام شد ✅')
        login(data.user)
        setTimeout(() => nav('/'), 1000)
      } else {
        setError('ثبت‌نام ناموفق بود')
      }
    } catch (err) {
      console.error(err)
      setError(err.message || 'خطا در ثبت‌نام')
    }
  }

  return (
    <div className="grid" style={{ maxWidth: 540, margin: '20px auto' }}>
      <div className="card">
        <h2>ایجاد حساب</h2>
        <form onSubmit={submit} className="grid">
          <label>نام
            <input
              value={name}
              onChange={e => setName(e.target.value)}
              required
            />
          </label>
          <label>رمز عبور
            <input
              type="password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              required
            />
          </label>

          {error && <small style={{ color: '#f87171' }}>{error}</small>}
          {successMessage && <small style={{ color: '#4ade80' }}>{successMessage}</small>}

          <div className="row" style={{ justifyContent: 'flex-end', fontSize: '20px' }}>
            <button className="btn btn-accent" type="submit" style={{ fontSize: '20px' }}>ثبت‌نام</button>
          </div>
        </form>
      </div>
    </div>
  )
}
