import { useState } from "react";
import EditTodoForm from "./EditTodoForm";

const TodosList = (props) => {
  const [isAnyTodoBeingEdited, setIsAnyTodoBeingEdited] = useState(false);
  const [todoToBeEdited, setTodoToBeEdited] = useState(null);

  const editTodo = (todoClickedToEdit) => {
    setIsAnyTodoBeingEdited(true);
    setTodoToBeEdited(todoClickedToEdit);
  };

  return (
    <div className="mt-8">
      {props.todosListArray.map((task) => (
        <div
          className="flex justify-between items-center border-b py-3"
          key={task.id}
        >
          <h1>{task.taskName}</h1>

          <div className="flex gap-3">
            <button
              className="bg-red-500 border border-black text-white rounded px-3 py-1 cursor-pointer"
              onClick={() => props.deleteTodoFunction(task.id)}
            >
              Delete
            </button>

            <button
              className="bg-indigo-500 border border-black text-white rounded px-3 py-1 cursor-pointer"
              onClick={() => editTodo(task)}
            >
              Edit
            </button>
          </div>
        </div>
      ))}

      {isAnyTodoBeingEdited && (
        <EditTodoForm
          todoToBeEdited={todoToBeEdited}
          setIsAnyTodoBeingEdited={setIsAnyTodoBeingEdited}
          updateTodoFunction={props.updateTodoFunction}
        />
      )}
    </div>
  );
};

export default TodosList;