import { useState } from 'react'
import Card from './components/Card.jsx'

function App() {

  let myObj = {
    name: "Abdul Samad",
    age: 16,
    passion: "Coding"
  }

  let newArr = [1, 2, 3]
  return (
    <>
      <h1 className='bg-green-700' >Tailwind Test</h1>
      <Card name="Abdul Samad" relation="I am small brother" />
      <Card name="Abdullah Jilani" relation="I am middle brother" />
      <Card name="Abdul Qadir" relation="I am big brother" />


    </>
  )
}

export default App
