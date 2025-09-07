import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { useForm } from "react-hook-form"

import HandleForm from './myForm'
import { ParentComponent } from './propDrilling'

function App() {
  // const [count, setCount] = useState(0)

  return (
    <>
      <HandleForm />
      <ParentComponent/>
    </>
  )
}

export default App
