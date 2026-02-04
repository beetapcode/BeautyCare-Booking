import { useState } from 'react'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div className="app">
      <header className="header">
        <h1>💄 Beauty Care Booking</h1>
        <p>Welcome to our booking system</p>
      </header>
      
      <main className="main">
        <section className="hero">
          <h2>Book Your Beauty Services</h2>
          <p>Premium beauty care at your fingertips</p>
          <button onClick={() => setCount(count + 1)}>
            Counter: {count}
          </button>
        </section>
      </main>
    </div>
  )
}

export default App
