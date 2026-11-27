import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'





function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <form> 
        <label htmlFor="usernameField">Nazwa użytkownika:</label>
        <input type="text" id="usernameField" />



      </form>
    </>
  )
}

export default App
