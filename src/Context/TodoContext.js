import { useContext,createContext } from "react";

export const TodoContext = createContext({
    Todo: [
        {id: 1,
         Todo : "Create To do",
         Complete : false   
        }
    ]
    ,
    addTodo : (Todo)=> {},
    updateTodo : (id,Todo)=>{},
    deleteTodo : (id) => {},
    toggleComplete : (id) => {}
});

export const TodoProvider = TodoContext.Provider;

export function useTodo() {
    return useContext(TodoContext);
}