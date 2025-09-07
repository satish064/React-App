import { useEffect, useState } from "react";
import TodoInput from "./components/Todoinput";
import TodoList from "./components/TodoList";

function App() {
  const [todos , setTodos] = useState([])
  const [newValue, setNewValue] = useState(null)

  function persistData(newList){
    localStorage.setItem('todos',JSON.stringify({todos: newList}))
  }
  function handleAddTodo(newTodo) {
    const newTodoList = [...todos , newTodo]
    persistData(newTodoList)
    setTodos(newTodoList)
  }

  function handleDeleteTodo(index){
    const newTodoList = todos.filter((todo,todoIdx)=> todoIdx !== index)
    persistData(newTodoList)
    setTodos(newTodoList)
  }
  
  function handleEditTodo(index) {
    setNewValue(todos[index])
    handleDeleteTodo(index)
  }

  useEffect(()=>{
    if(!localStorage) 
      return

    let localTodos = localStorage.getItem('todos')

    if(!localTodos)
      return

    localTodos = JSON.parse(localTodos).todos
    setTodos(localTodos)
  },[])

  return (
    <>
      <TodoInput handleAddTodo={handleAddTodo} newValue={newValue} setNewValue={setNewValue}/>
      <TodoList todos={todos} handleEditTodo={handleEditTodo} handleDeleteTodo={handleDeleteTodo} />
    </>
  )
}

export default App;
