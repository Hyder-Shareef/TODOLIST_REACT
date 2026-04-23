import { useState } from "react";
import TodosList from "./TodosList";

const TodoApp = () => {
  const [todosList, setTodosList] = useState([]);
  const [inputString, setInputString] = useState("");

  const inputOnChange = (event) => {
    setInputString(event.target.value);
  };

  const addTodo = () => {
    if (inputString.trim() === "") {
      return;
    }

    const newTodoObj = {
      id: Date.now(),
      taskName: inputString,
    };

    setTodosList([...todosList, newTodoObj]);
    setInputString("");
  };

  const deleteTodo = (taskIDToBeDeleted) => {
    const newTodosArray = todosList.filter((todo) => {
      return todo.id !== taskIDToBeDeleted;
    });

    setTodosList(newTodosArray);
  };

  const updateTodo = (todoId, updatedTaskName) => {
    const newUpdatedArray = todosList.map((todo) => {
      return todo.id === todoId
        ? { ...todo, taskName: updatedTaskName }
        : todo;
    });

    setTodosList(newUpdatedArray);
  };

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center items-start pt-20">
      <div className="bg-white shadow-md rounded p-6 w-[500px]">
        <h1 className="text-2xl font-bold mb-5">Todo List</h1>

        <div className="flex gap-3">
          <input
            type="text"
            className="border border-black px-4 py-2 rounded w-full"
            placeholder="Enter a task"
            value={inputString}
            onChange={inputOnChange}
          />

          <button
            className="px-4 py-2 bg-amber-100 border rounded cursor-pointer"
            onClick={addTodo}
          >
            Add
          </button>
        </div>

        <TodosList
          todosListArray={todosList}
          deleteTodoFunction={deleteTodo}
          updateTodoFunction={updateTodo}
        />
      </div>
    </div>
  );
};

export default TodoApp;