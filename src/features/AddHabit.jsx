import React, { useState } from 'react'

const AddHabit = ({onAddHabit}) => {
    const [habit, setHabit] = useState('');

    const handlesubmit = (e) => {
        e.preventDefault();
        if(!habit.trim()) return;
        onAddHabit(habit);
        setHabit('');}

  return (
    <div className='w-full max-w-lg flex flex-col items-center justify-center m-4 md:m-6 gap-4 px-2'>
        <div className='flex flex-col items-center text-center gap-1'>
            <h2 className='font-bold text-2xl md:text-3xl text-gray-800 '>Let's get busy today</h2>
            <p className='text-lg md:text-xl text-gray-500'>Add your habit for the day</p>
        </div>
        <form className='flex flex-col sm:flex-row items-center justify-center w-full gap-2'
        onSubmit={handlesubmit}>
            <input
            className='flex-1 border-2 border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-700 text-base md:text-lg' 
                type="text"
                placeholder='Your habit' 
                value={habit}
                onChange={(e) => setHabit(e.target.value)}
            />
            <button type='submit' className='ml-2 bg-blue-300 py-2 px-4 rounded-lg text-blue-900 font-semibold text-base md:text-lg hover:bg-blue-400 cursor-pointer'>Add</button>
        </form>
    </div>
  )
}

export default AddHabit
