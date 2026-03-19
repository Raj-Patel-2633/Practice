import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
import './App.css'
import Counter from './components/Counter'
import Log from "./components/Log";


function App() {
const [count,setCount]=useState(0);
  return (
    <>
      <Counter count={count} setCount={setCount}/>
      <Log count={count}/>
    </>
  )
}

export default App
