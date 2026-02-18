import { useState, useEffect } from "react"
import Button from "./components/Button"

type Operator = "+" | "-" | "*" | "/"

function App() {
  const [currentValue, setCurrentValue] = useState("0")
  const [previousValue, setPreviousValue] = useState<string | null>(null)
  const [operator, setOperator] = useState<Operator | null>(null)
  const [expression, setExpression] = useState("") // Live expression line
  const [history, setHistory] = useState<string[]>([]) // Only completed calculations
  const [darkMode, setDarkMode] = useState(true)
  const [scientific, setScientific] = useState(false)
  const [shouldReset, setShouldReset] = useState(false)

  // Handle Numbers & Decimal
  const handleNumber = (num: string) => {
    if (shouldReset) {
      setCurrentValue(num === "." ? "0." : num)
      setShouldReset(false)
      return
    }
    if (num === "." && currentValue.includes(".")) return
    if (currentValue === "0" && num !== ".") setCurrentValue(num)
    else setCurrentValue(currentValue + num)
  }

  // Handle Operator
  const handleOperator = (op: Operator) => {
    if (operator && previousValue && !shouldReset) {
      calculate()
    } else {
      setPreviousValue(currentValue)
    }
    setOperator(op)
    setExpression(`${currentValue} ${op}`) // Live expression line
    setShouldReset(true)
  }

  // Calculate Result
  const calculate = () => {
    if (!previousValue || !operator) return

    const prev = parseFloat(previousValue)
    const current = parseFloat(currentValue)
    let result = 0

    switch (operator) {
      case "+": result = prev + current; break
      case "-": result = prev - current; break
      case "*": result = prev * current; break
      case "/": result = prev / current; break
    }

    // Push only completed calculation to history
    setHistory([`${previousValue} ${operator} ${currentValue} = ${result}`, ...history])
    setCurrentValue(result.toString())
    setExpression("") // Clear live expression
    setPreviousValue(null)
    setOperator(null)
    setShouldReset(true)
  }

  // Clear All
  const clear = () => {
    setCurrentValue("0")
    setPreviousValue(null)
    setOperator(null)
    setExpression("")
  }

  // Keyboard Support
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isNaN(Number(e.key))) handleNumber(e.key)
      if (e.key === ".") handleNumber(".")
      if (e.key === "+") handleOperator("+")
      if (e.key === "-") handleOperator("-")
      if (e.key === "*") handleOperator("*")
      if (e.key === "/") handleOperator("/")
      if (e.key === "Enter") calculate()
      if (e.key === "Backspace") clear()
    }

    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [currentValue, previousValue, operator])

  return (
    <div className={`${darkMode ? "bg-gray-900 text-white" : "bg-gray-200 text-black"} min-h-screen flex items-center justify-center transition-colors duration-500`}>

      {/* Dark Mode Toggle */}
      <button
        onClick={() => setDarkMode(!darkMode)}
        className="absolute top-6 right-6 px-4 py-2 rounded-lg bg-blue-600 text-white"
      >
        Toggle Mode
      </button>

      <div className="w-full max-w-sm mx-4 bg-gray-950 p-6 rounded-2xl shadow-xl">

        {/* Scientific Mode Toggle */}
        <button
          onClick={() => setScientific(!scientific)}
          className="mb-3 w-full py-2 bg-purple-600 rounded-lg"
        >
          {scientific ? "Basic Mode" : "Scientific Mode"}
        </button>

        {/* Expression Line (live operator) */}
        <div className="text-sm text-gray-400 text-right min-h-[24px]">
          {expression}
        </div>

        {/* Main Display */}
        <div className="mb-4 p-4 bg-gray-800 rounded-xl text-right text-3xl font-bold">
          {currentValue}
        </div>

        {/* Buttons */}
        <div className="grid grid-cols-4 gap-3">

          <Button label="7" onClick={handleNumber} />
          <Button label="8" onClick={handleNumber} />
          <Button label="9" onClick={handleNumber} />
          <Button label="/" onClick={() => handleOperator("/")} />

          <Button label="4" onClick={handleNumber} />
          <Button label="5" onClick={handleNumber} />
          <Button label="6" onClick={handleNumber} />
          <Button label="*" onClick={() => handleOperator("*")} />

          <Button label="1" onClick={handleNumber} />
          <Button label="2" onClick={handleNumber} />
          <Button label="3" onClick={handleNumber} />
          <Button label="-" onClick={() => handleOperator("-")} />

          <Button label="0" onClick={handleNumber} className="col-span-2" />
          <Button label="." onClick={handleNumber} />
          <Button label="+" onClick={() => handleOperator("+")} />

          {scientific && (
            <>
              <Button
                label="√"
                onClick={() => setCurrentValue(Math.sqrt(parseFloat(currentValue)).toString())}
              />
              <Button
                label="x²"
                onClick={() => setCurrentValue((parseFloat(currentValue) ** 2).toString())}
              />
            </>
          )}

          <Button
            label="C"
            onClick={clear}
            className="col-span-2 bg-red-600 hover:bg-red-500"
          />

          <Button
            label="="
            onClick={calculate}
            className="col-span-2 bg-blue-600 hover:bg-blue-500"
          />
        </div>

        {/* Completed Calculation History */}
        <div className="mt-6 max-h-32 overflow-y-auto text-sm text-gray-400">
          {history.map((item, index) => (
            <div key={index}>{item}</div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default App
