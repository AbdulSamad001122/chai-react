
import { useState } from "react"
import './App.css'


function App() {

  function addValue() {
    if (counter === 100) {
      alert("We cannot increase above ten")
    } else {
      setCounter(counter + 1)
    }
  }

  function subValue() {
    if (counter === 0) {
      alert("We cannot decrease below zero")
    } else {
      setCounter(counter - 1)
    }

  }

  function resetValue() {
    setCounter(0)
  }

  let [counter, setCounter] = useState(0)

  return (
    <>

      <p>Current Value : {counter}</p>

      <button onClick={addValue}>Increase</button>
      <br />
      <button onClick={subValue}>Decrease</button>
      <br />
      <button onClick={resetValue}>Reset</button>

    </>
  )
}

export default App
