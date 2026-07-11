import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import AddStudent from './Components/AddStudent'
import SearchStudent from './Components/SearchStudent'
import DeleteStudent from './Components/DeleteStudent'
import Navigation from './Components/Navigation'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <AddStudent />
      <SearchStudent />
      <DeleteStudent />
      <Navigation />

    </>
  )
}

export default App
