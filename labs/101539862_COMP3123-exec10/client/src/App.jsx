import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { store, increment, decrement, reset, loginSuccess, logout } from './store.js'

const API = 'http://localhost:5001'

// A JWT is header.payload.signature. The payload is only base64url encoded,
// so the client can read it (but cannot change it without breaking the signature).
function decodePayload(token) {
  const part = token.split('.')[1].replace(/-/g, '+').replace(/_/g, '/')
  return JSON.parse(atob(part))
}

function LoginCard() {
  const dispatch = useDispatch()
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')
    try {
      const res = await fetch(`${API}/api/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password }),
      })
      const data = await res.json()
      if (!res.ok) return setError(`${res.status}: ${data.message}`)
      dispatch(loginSuccess(data.token)) // DISPATCH: send the action to the store
    } catch {
      setError('Cannot reach the server on port 5001')
    }
  }

  return (
    <section className="card">
      <h2>1. Login (server signs a JWT)</h2>
      <form onSubmit={handleSubmit}>
        <label>Username
          <input value={username} onChange={(e) => setUsername(e.target.value)} placeholder="student" />
        </label>
        <label>Password
          <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="lab10pass" />
        </label>
        <button type="submit" disabled={!username || !password}>Login</button>
      </form>
      {error && <p className="error">{error}</p>}
    </section>
  )
}

function TokenCard({ token }) {
  const dispatch = useDispatch()
  const payload = decodePayload(token)
  return (
    <section className="card">
      <h2>1. Logged in as {payload.username}</h2>
      <p>The token is kept in the Redux store (state.auth.token).</p>
      <pre>{token}</pre>
      <p>Decoded payload (expires {new Date(payload.exp * 1000).toLocaleTimeString()}):</p>
      <pre>{JSON.stringify(payload, null, 2)}</pre>
      <p><button className="secondary" onClick={() => dispatch(logout())}>Logout</button></p>
    </section>
  )
}

function ProtectedCard({ token }) {
  const [result, setResult] = useState(null)

  async function callProfile(withToken) {
    try {
      const res = await fetch(`${API}/api/profile`, {
        headers: withToken && token ? { Authorization: `Bearer ${token}` } : {},
      })
      setResult({ status: res.status, body: await res.json() })
    } catch {
      setResult({ status: 0, body: { message: 'Cannot reach the server on port 5001' } })
    }
  }

  return (
    <section className="card">
      <h2>2. Protected route (GET /api/profile)</h2>
      <button onClick={() => callProfile(true)} disabled={!token}>Call with token</button>
      <button className="secondary" onClick={() => callProfile(false)}>Call without token</button>
      {result && (
        <>
          <p className={result.status === 200 ? 'ok' : 'error'}>HTTP {result.status}</p>
          <pre>{JSON.stringify(result.body, null, 2)}</pre>
        </>
      )}
    </section>
  )
}

function CounterCard() {
  const value = useSelector((state) => state.counter.value) // read STATE
  const dispatch = useDispatch()
  return (
    <section className="card">
      <h2>3. Counter (state.counter.value)</h2>
      <p className="count">{value}</p>
      <button onClick={() => dispatch(increment())}>+1</button>
      <button onClick={() => dispatch(increment(5))}>+5</button>
      <button onClick={() => dispatch(decrement())}>-1</button>
      <button className="secondary" onClick={() => dispatch(reset())}>Reset</button>
    </section>
  )
}

function SubscribeCard() {
  const [entries, setEntries] = useState([])

  useEffect(() => {
    // SUBSCRIBE: the listener runs after every dispatched action
    const unsubscribe = store.subscribe(() => {
      const s = store.getState()
      const line = `${new Date().toLocaleTimeString()}  counter=${s.counter.value}  loggedIn=${Boolean(s.auth.token)}`
      setEntries((prev) => [line, ...prev].slice(0, 20))
    })
    return unsubscribe // stop listening when the component is removed
  }, [])

  return (
    <section className="card">
      <h2>4. store.subscribe() log</h2>
      {entries.length === 0 && <p>No state change yet.</p>}
      <ul className="log">{entries.map((line, i) => <li key={i}>{line}</li>)}</ul>
    </section>
  )
}

export default function App() {
  const token = useSelector((state) => state.auth.token)
  return (
    <div className="app">
      <h1>Lab 10 - React Redux + JWT</h1>
      <p className="sub">Junyong Choi (101539862) - COMP3123</p>
      <div className="grid">
        {token ? <TokenCard token={token} /> : <LoginCard />}
        <ProtectedCard token={token} />
        <CounterCard />
        <SubscribeCard />
      </div>
    </div>
  )
}
