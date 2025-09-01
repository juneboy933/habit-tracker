import { useState } from "react"

const QuoteGenerator = () => {
    const quotes = [
        "Success is the sum of small efforts repeated daily.",
        "Discipline is choosing between what you want now and what you want most.",
        "Motivation gets you started, habit keeps you going.",
        "Don't watch the clock; do what it does. Keep going.",
        "Little by little, one travels far."
    ]

    const [quote, setQuote] = useState(quotes[0]);

    const randomQuote = () => {
        const randomIndex = Math.floor(Math.random() * quotes.length);
        setQuote(quotes[randomIndex]);
    }

  return (
    <div className="bg-white shadow-lg text-center rounded-lg text-gray-700 p-4 md:p-6 w-full max-w-sm mb-4 ">
      <p className="text-base md:text-lg italic mb-4">"{quote}"</p>
      <button onClick={randomQuote} className="bg-blue-300 px-3 py-2 rounded-lg text-blue-800 hover:bg-blue-400 cursor-pointer text-sm md:text-base">Quote</button>
    </div>
  )
}

export default QuoteGenerator
