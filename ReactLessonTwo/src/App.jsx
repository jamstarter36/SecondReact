import { useState } from 'react'
import './App.css'
import { UserDashboard } from './components/UserDashboard'
import { SimpleCounter } from './components/SimpleCounter'
import { PrevStateCounter } from './components/PrevStateCounter'

function App() {
  return (
    <>
      <div className='border border-black'>
        <PrevStateCounter />
      </div>
      <div className='border border-black'>
        <SimpleCounter />
      </div>
      <div className='border border-black'>
        <h1>This is your credits:</h1>
        <UserDashboard />
      </div>
    </>
  )
}

export default App
