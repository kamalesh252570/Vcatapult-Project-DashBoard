import { useEffect, useState } from 'react'
import axios from 'axios'
import './App.css'

function App() {
  const [message, setMessage] = useState('Connecting to backend...')
  const [error, setError] = useState('')

  useEffect(() => {
    axios.get('http://127.0.0.1:8000/api/')
      .then((response) => {
        setMessage(response.data.message)
      })
      .catch((error) => {
        console.error(error)
        setError('Backend connection failed')
      })
  }, [])

  return (
    <div>
      <h1>Project Dashboard</h1>
      <h2>Backend Connection Test</h2>

      {error ? (
        <p>{error}</p>
      ) : (
        <p>{message}</p>
      )}
    </div>
  )
}

export default App