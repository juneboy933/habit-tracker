import React, { useEffect, useState } from 'react'
import AddHabit from './features/AddHabit'
import QuoteGenerator from './features/QuoteGenerator';

const App = () => {
  const [habits, sethabits] = useState(() => {
    const savedHabits = localStorage.getItem('habits');
    return savedHabits ? JSON.parse(savedHabits): [];
  });

  // Save habits to local storage whenever they change
  useEffect(() => {
    localStorage.setItem('habits', JSON.stringify(habits));
  }, [habits]);

  const handleAdd = (habit) => {
    sethabits([...habits, {id: crypto.randomUUID(), name: habit, completed: false}]);
  }

  const toggleComplete = (id) => {
    sethabits(habits.map(h => h.id === id ? {...h, completed: true}:h));
  }

  return (
    <div className='min-h-screen w-full flex flex-col items-center bg-gray-100'>
      <AddHabit onAddHabit={handleAdd} />
      <QuoteGenerator />
      {habits.length === 0 && <p className=' text-base md:text-lg text-gray-400'>No habit added yet</p>}
        <ul className='w-full max-w-lg felx flex-col items-center gap-3 mt-4'>
          {habits.map((h) => (
            <li key={h.id} className='flex flex-col sm:flex-row items-center justify-between bg-white shadow-md rounded-lg p-4 mb-4 w-full'>
              <span className={`text-gray-800 text-base md:text-lg font-medium text-center sm:text-left ${h.completed ? "line-through text-green-600" : ""}`}>
                {h.name}
              </span>
              <button onClick={() => toggleComplete(h.id)}  className={`mt-2 sm:mt-0 sm:ml-2 py-2 px-4 rounded-lg font-semibold cursor-pointer transition 
                ${h.completed 
                  ? 'bg-green-300 text-green-900 hover:bg-green-400' 
                  : 'bg-blue-300 text-blue-800 hover:bg-blue-400'}`}>
                {h.completed ? 'Completed' : 'Mark as Done'}
              </button>
            </li>
          ))}
        </ul>
    </div>
  )
}

export default App
