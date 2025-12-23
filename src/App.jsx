import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import QuizSelection from './quizSelection'

function App() {

  return (
    <div className='outer'>
      {/* <h1>Master Component</h1> */}
      <QuizSelection></QuizSelection>
    </div>
  )
}

export default App
