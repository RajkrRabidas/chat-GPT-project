import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import axios from 'axios'
import '../App.css'

const Register = () => {
  const [email, setEmail] = useState('')
  const [firstName, setFirstName] = useState('')
  const [lastName, setLastName] = useState('')
  const [password, setPassword] = useState('')
  const navigate = useNavigate()

  const handleSubmit = (e) => {
    e.preventDefault()
    axios.post('http://localhost:3000/api/auth/register', {
      email,
      fullName: {
        firstName,
        lastName
      },
      password
    },{
      withCredentials: true
    }).then((res) => {
      console.log(res)
      navigate("/")
    }).catch((err) => {
      console.error(err)
    }).finally(() => {
      setEmail('')
      setFirstName('')
      setLastName('')
      setPassword('')
    })
  }

  return (
    <main className="auth-page">
      <section className="auth-card" aria-labelledby="register-heading">
        <h1 id="register-heading" className="auth-title">Create account</h1>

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

          <div className="row">
            <label className="input-group col">
              <span className="label">First name</span>
              <input
                type="text"
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
                required
                placeholder="First name"
              />
            </label>

            <label className="input-group col">
              <span className="label">Last name</span>
              <input
                type="text"
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
                required
                placeholder="Last name"
              />
            </label>
          </div>

          <label className="input-group">
            <span className="label">Password</span>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              placeholder="Create a password"
            />
          </label>

          <button type="submit" className="btn-primary">Create account</button>
        </form>

        <p className="muted">Already have an account? <Link to="/login">Sign in</Link></p>
      </section>
    </main>
  )
}

export default Register
