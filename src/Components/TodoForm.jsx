import React, { useState } from 'react'
import { useTodo } from '../Context';

function TodoForm() {
    const [todo, setTodo] = useState('');
    const { addTodo } = useTodo();

    const add = (e) => {
        e.preventDefault();

        if (!todo) return

        addTodo({ Todo: todo, Complete: false })
        setTodo("")
    }

    return (
        <form onSubmit={add} className="flex w-full">
            <input
                type="text"
                placeholder="Write a task..."
                className="flex-1 rounded-l-lg px-4 py-2 bg-white/90 text-gray-800 placeholder-gray-500 border border-gray-300 focus:outline-none focus:ring-2 focus:ring-green-500 shadow-sm"
                value={todo}
                onChange={(e) => setTodo(e.target.value)}
            />
            <button
                type="submit"
                className="rounded-r-lg px-5 py-2 bg-green-600 text-white font-medium hover:bg-green-700 transition duration-200 shadow-sm"
            >
                Add
            </button>
        </form>
    )
}

export default TodoForm
