import { useEffect, useState } from 'react'
import './App.css'
import { TodoProvider, useTodo } from './Context'
import { TodoForm, TodoItem } from './Components';

function App() {
  
  const [todo,setTodo] = useState([]);

  const addTodo = (Todo)=> {
    setTodo((prev)=>[{id: Date.now() + Math.random(),...Todo},...prev])
  }

  const updateTodo = (id,Todo) => {
    setTodo((prev)=> prev.map((prevTodo)=>(
      prevTodo.id=== id? Todo :prevTodo
    )))
  }

  const deleteTodo = (id) =>{
    setTodo((prev)=> prev.filter((prevTodo)=> prevTodo.id !== id))
  }

  const toggleComplete = (id) => {
    setTodo((prev) => prev.map((prevTodo)=>(
      prevTodo.id === id ? {...prevTodo,Complete: !prevTodo.Complete}:prevTodo
    )))
  }

  useEffect(()=>{
   const Todo = JSON.parse(localStorage.getItem("todos"));
   
   if(Todo && Todo.length >0){
    setTodo(Todo); 
   }
  },[])

  useEffect(()=>{
   localStorage.setItem("todos",JSON.stringify(todo))
  },[todo])
   return (
    <>
     <TodoProvider value={{ todo, addTodo, updateTodo, deleteTodo, toggleComplete }}>
  <div className="bg-gradient-to-b from-[#0f172a] via-[#111827] to-black h-auto w-2xl mx-70 py-8 border-2 border-white rounded-2xl">
    <div className="w-full max-w-2xl mx-auto shadow-lg rounded-2xl px-6 py-5 text-gray-100 bg-[#1e293b]/70 backdrop-blur-md">
      <h1 className="text-3xl font-bold text-center mb-8 mt-2 text-indigo-400">
        Manage Your Todos
      </h1>
      <div className="mb-4">
        <TodoForm />
      </div>
      <div className="flex flex-wrap gap-y-3">
        {todo.map((todo) => (
          <div key={todo.id} className="w-full">
            <TodoItem todo={todo} />
          </div>
        ))}
      </div>
    </div>
  </div>
</TodoProvider>

    </>
  )
}

export default App
