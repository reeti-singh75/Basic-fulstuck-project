import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import axios from 'axios'
import { useEffect } from 'react'

function App() {
  const [jokes, setJocks] = useState([])


  useEffect(() => {
    // axios.get('http://localhost :3000/api/jokes') asha nhi likhana kyuki sence b=nhi banata hai 
    axios.get('/api/jokes')
      .then(response => {
        setJocks(response.data)
      })
      .catch(error => {
        console.error('Error fetching jokes:', error)
      })
  })
 

  return (
    <>
      <h1>chai and full stuck|youtub</h1>
      <p>JOKES:{jokes.length}</p>

      {
        jokes.map(joke => (
          <div key={joke.id} className='joke'>
            <h3>{joke.author}</h3>
            <p>{joke.content}</p>
          </div>
        ))
      }
    </>
  )
}

export default App
