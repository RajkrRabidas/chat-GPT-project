import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import '../App.css'
import axios from 'axios'

const Login = () => {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const navigate = useNavigate()

  const handleSubmit = (e) => {
    e.preventDefault()

    axios.post('http://localhost:3000/api/auth/login', { 
      email, password
    },
    {
      withCredentials: true
    }).then((res) => {
      console.log(res)
      navigate("/")
    }).catch((err)=> {
      console.error(err)
    }).finally(() => {
      setEmail('')
      setPassword('')
    })
  }

  return (
    <main className="auth-page">
      <section className="auth-card" aria-labelledby="login-heading">
        <h1 id="login-heading" className="auth-title">Sign in</h1>
        <form className="auth-form" onSubmit={handleSubmit} autoComplete="on">
          <label className="input-group">
            <span className="label">Email</span>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              placeholder="you@example.com"
            />
          </label>

          <label className="input-group">
            <span className="label">Password</span>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              placeholder="Enter your password"
            />
          </label>

          <button type="submit" className="btn-primary">Login</button>
        </form>

        <p className="muted">New here? <Link to="/register">Create an account</Link></p>
      </section>
    </main>
  )
}

export default Login
