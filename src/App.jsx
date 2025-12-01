import { useState, useEffect } from "react";
import { TodoProvider } from "./contexts";
import { TodoForm, TodoItem } from "./components";
import "./App.css";

function App() {
  const [todos, setTodos] = useState([]);

  // these all the functionality

  const addTodo = (todo) => {
    // taking the new todo from the state
    setTodos((prev) => [{ id: Date.now(), ...todo }, ...prev]); // prev and ...prev we used to restore or keep the old values of todo and then add the new todo with the id and other todo value
  };

  const updateTodo = (id, todo) => {
    // taking the id and todo which has to update with the new todo
    setTodos((prev) =>
      prev.map((prevTodo) => (prevTodo.id === id ? todo : prevTodo))
    ); // in this we will go and map throught the previous todos and then we will mathch the todo id with the current todo id(which we have to update) and if it is matches the id then it will update the todo and if not then it will write the previous todo
  };

  const deleteTodo = (id) => {
    setTodos((prev) => prev.filter((prevTodo) => prevTodo.id !== id)); // prev.filter will filter out the values which is eqaul to the prev.id and the filter works on the true statement, so if the prev.id didnt match the id then keep it in the array but if it does then dont take  it or remove it
  };

  const toggleComplete = (id) => {
    setTodos((prev) =>
      prev.map(
        (
          prevTodo // first we will find the prevTodo and the map through it then we will match the particular todo with the id , if it doesnt match then give me back the prevTodo and if it does match then return me the prevTodo value of that todo and then change the completed to reverse of what is it given
        ) =>
          prevTodo.id === id
            ? { ...prevTodo, completed: !prevTodo.completed }
            : prevTodo
      )
    );
  };

  useEffect(() => {
    // useEffect will restore all the datas from the local storage when page gets refresh
    const todos = JSON.parse(localStorage.getItem("todos")); // taking the items from the local storage

    if (todos && todos.length > 0) {
      // checking is there is any todo and the length of todo is greater than 0
      setTodos(todos);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos)); // storing the data in the local storage if the todos changes
  }, [todos]);
  return (
    <TodoProvider
      value={{ todos, updateTodo, deleteTodo, toggleComplete, addTodo }}
    >
      <div className="bg-[#172842] min-h-screen py-8">
        <div className="w-full max-w-2xl mx-auto shadow-md rounded-lg px-4 py-3 text-white">
          <h1 className="text-2xl font-bold text-center mb-8 mt-2">
            DO IT TODO
          </h1>
          <div className="mb-4">
            {/* Todo form goes here */}
            <TodoForm />
          </div>
          <div className="flex flex-wrap gap-y-3">
            {/*Loop and Add TodoItem here */}
            {todos.map((todo) => (
              <div key={todo.id} className="w-full">
                <TodoItem todo={todo} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </TodoProvider>
  );
}

export default App;
