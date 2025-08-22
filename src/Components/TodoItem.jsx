import React, { useState } from 'react'
import { useTodo } from '../Context'

function TodoItem({ todo }) {
  const [isTodoEditable, setIsTodoEditable] = useState(false)
  const [todoMsg, setTodoMsg] = useState(todo.Todo)
  const { updateTodo, deleteTodo, toggleComplete } = useTodo();

  const editTodo = () => {
    updateTodo(todo.id, { ...todo, Todo: todoMsg })
    setIsTodoEditable(false)
  }

  const toggleCompleted = () => {
    toggleComplete(todo.id)
  }

  return (
    <div
      className={`flex items-center border rounded-xl px-4 py-2 gap-x-3 shadow-md transition duration-300 ${
        todo.Complete ? "bg-green-100 border-green-300" : "bg-purple-100 border-purple-300"
      }`}
    >
      <input
        type="checkbox"
        className="cursor-pointer w-5 h-5 accent-green-600"
        checked={todo.Complete}
        onChange={toggleCompleted}
      />
      <input
        type="text"
        className={`flex-1 bg-transparent text-gray-800 text-base rounded-lg transition ${
          isTodoEditable
            ? "border border-gray-300 px-2 focus:outline-none focus:ring-2 focus:ring-purple-400"
            : "border-transparent"
        } ${todo.Complete ? "line-through text-gray-500" : ""}`}
        value={todoMsg}
        onChange={(e) => setTodoMsg(e.target.value)}
        readOnly={!isTodoEditable}
      />
      {/* Edit / Save */}
      <button
        className="inline-flex w-8 h-8 rounded-full text-lg border border-gray-300 justify-center items-center bg-white hover:bg-gray-200 shrink-0 disabled:opacity-50 transition"
        onClick={() => {
          if (todo.Complete) return;
          if (isTodoEditable) {
            editTodo();
          } else {
            setIsTodoEditable((prev) => !prev);
          }
        }}
        disabled={todo.Complete}
      >
        {isTodoEditable ? "📁" : "✏️"}
      </button>
      {/* Delete */}
      <button
        className="inline-flex w-8 h-8 rounded-full text-lg border border-gray-300 justify-center items-center bg-white hover:bg-red-100 text-red-600 shrink-0 transition"
        onClick={() => deleteTodo(todo.id)}
      >
        ❌
      </button>
    </div>
  )
}

export default TodoItem
