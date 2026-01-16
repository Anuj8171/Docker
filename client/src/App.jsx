import { useState,useEffect } from 'react'

import './App.css'

function App() {
  const [message, setMessage] = useState("")
 useEffect(() => {
        fetch('http://localhost:4000/api/message')
      .then(response => response.text())
      .then(data => setMessage(data))
      .catch(error => console.error('Error fetching message:', error));
  }, []);
  return (
    <>
      <h1>Welcome to Anuj Docker</h1>
       <h2>{message}</h2>
    </>
  )
}

export default App
