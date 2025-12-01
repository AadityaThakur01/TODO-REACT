import { createContext, useContext } from "react";

export const TodoContext = createContext({
  todos: [
    {
      id: 1, // these all are the values
      todo: "todo message",
      completed: false,
    },
  ],
  addTodo: (todo) => {},
  updateTodo: (id, todo) => {}, // these all are the methods
  deleteTodo: (id) => {}, // Method functionality we will write on the app.jsx
  toggleComplete: (id) => {},
});

export const useTodo = () => {
  return useContext(TodoContext);
};

export const TodoProvider = TodoContext.Provider;
