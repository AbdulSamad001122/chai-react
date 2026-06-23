import { useState, useCallback, useEffect } from 'react'

function App() {

  const [password, setPassword] = useState("")
  const [length, setLength] = useState(12)
  const [number, setNumber] = useState(false)
  const [specialCharacter, setSpecialCharacter] = useState(false)


  const passwordGenerator = useCallback(() => {
    let pass = ""
    let str = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ"

    if (number) str += "0123456789"
    if (specialCharacter) str += "@#$%&*"

    for (let i = 0; i < length; i++) {
      const charIndex = Math.floor(Math.random() * str.length)
      pass += str.charAt(charIndex)
    }

    setPassword(pass)

    console.log(pass, pass.length)
  }, [length, number, specialCharacter])


  useEffect(() => {
    passwordGenerator();
  }, [length, number, specialCharacter]);
  return (
    <>
      <div className="min-h-screen flex items-center justify-center bg-gray-900">

        <div className="bg-gray-800 p-4 rounded-xl shadow-lg w-[400px]">

          {/* Input + Copy */}
          <div className="flex items-center bg-gray-700 rounded-lg overflow-hidden">
            <input
              type="text"
              value="Jo1i2jvD9VHx"
              readOnly
              className="flex-1 px-3 py-2 bg-transparent text-green-400 outline-none"
            />
            <button className="bg-green-500 hover:bg-green-600 text-black px-4 py-2">
              Copy
            </button>
          </div>

          {/* Slider */}
          <div className="mt-4 flex items-center gap-3">
            <input
              type="range"
              min="6"
              max="20"
              className="w-full accent-green-500"
              value={length}
              onChange={(e) => setLength(e.target.value)}
            />
            <span className="text-green-400 text-sm">Length {length}</span>
          </div>

          {/* Options */}
          <div className="mt-3 flex items-center gap-4 text-sm text-green-300">

            <label className="flex items-center gap-1">
              <input type="checkbox" value={number} onChange={(e) => setNumber(e.target.checked)} className="accent-green-500" />
              Numbers
            </label>

            <label className="flex items-center gap-1">
              <input type="checkbox" value={specialCharacter} onChange={(e) => setSpecialCharacter(e.target.value)} className="accent-green-500" />
              Characters
            </label>

          </div>

        </div>

      </div>
    </>
  )
}

export default App
