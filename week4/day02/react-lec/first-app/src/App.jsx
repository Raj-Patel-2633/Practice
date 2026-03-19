import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Form_item from './components/Formitem'

function App() {

  return (
    <>
     <Form_item defaultValue={'fromitem'} color='abc' />
    </>
  )
}

export default App
