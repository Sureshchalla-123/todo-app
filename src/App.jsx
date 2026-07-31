
import { useState, useEffect } from "react"
import Todo from "./Components/Todo"

function App() {

  const [task, setTask] = useState("");
  const [todoList, setTodoList] = useState(() => {
  const storedTodos = localStorage.getItem("todos");
  return storedTodos ? JSON.parse(storedTodos) : [];
});

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todoList));
  },[todoList])
  
  const clickAdd = () => {
    setTodoList((prev) => [...prev , {id: crypto.randomUUID(), text:task, completed:false}])
    setTask("");
  }

  const deleteTodo = (id) => {
    setTodoList((prev) => prev.filter((todo) => todo.id !== id));
  }

  const toggleTodo = (id) => {
  setTodoList((prev) =>
    prev.map((todo) =>
      todo.id === id
        ? { ...todo, completed: !todo.completed }
        : todo
    )
  );
};

  return (
    <>
      <div id="headingContainer" className="mx-16 my-10">
        <div >
          <h1 className="text-3xl text-center">
            Todos
          </h1>
        </div>
        <div id="inputContainer"  className="flex flex-col justify-start items-start gap-4">
          <h1><span className="font-bold">Create</span> Task</h1>
          <input
               id="denineTodo"
               type="text"
               className="w-full h-[40px] border border-gray-500 rounded-lg px-4"
               placeholder="What needs to be done?"
               value={task}
               onChange={(e) => setTask(e.target.value)}
          />
          <button className="px-4 py-2 bg-[#4C63B6] rounded-lg text-white" onClick={clickAdd} >Add</button>
        </div>
        <div id="todoContainer" className="mt-6">

          <h1 className="text-2xl font-bold">My Tasks</h1>
            <ul>
              {
                todoList.map((todo) => <Todo key={todo.id} id={todo.id} text={todo.text} onDelete={deleteTodo}  completed={todo.completed} toggle={toggleTodo} />)  
              }
            </ul>
        </div>
      </div>
    </>
  )
}

export default App
