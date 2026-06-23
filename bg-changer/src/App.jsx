import { use, useState } from 'react'

function App() {

  function changeColor(color) {
    setColor(color)
  }

  const [color, setColor] = useState("red")

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 gap-6">

      {/* Box */}
      <div className="w-[300px] h-[300px] rounded-2xl shadow-lg border border-gray-300" style={{ backgroundColor: color }}></div>

      {/* Buttons */}
      <div className="flex flex-wrap justify-center gap-4">

        <button
          onClick={() => changeColor("red")}
          className="px-4 py-2 text-black rounded-lg shadow hover:scale-105 transition bg-red-500"
        >
          Red
        </button>

        <button
          onClick={() => changeColor("blue")}
          className="px-4 py-2 text-black rounded-lg shadow hover:scale-105 transition bg-blue-500"
        >
          Blue
        </button>

        <button
          onClick={() => changeColor("green")}
          className="px-4 py-2 text-black rounded-lg shadow hover:scale-105 transition bg-green-500"
        >
          Green
        </button>

        <button
          onClick={() => changeColor("yellow")}
          className="px-4 py-2 text-black rounded-lg shadow hover:scale-105 transition bg-yellow-500"
        >
          Yellow
        </button>

        <button
          onClick={() => changeColor("purple")}
          className="px-4 py-2 text-black rounded-lg shadow hover:scale-105 transition bg-purple-500"
        >
          Purple
        </button>

      </div>

    </div >
  );
}

export default App
