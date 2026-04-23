import { useState } from "react";

const EditTodoForm = (props) => {
  const [inputBeingEntered, setInputBeingEntered] = useState(
    props.todoToBeEdited.taskName
  );

  const submitEditedTodo = () => {
    if (inputBeingEntered.trim() === "") {
      return;
    }

    props.updateTodoFunction(
      props.todoToBeEdited.id,
      inputBeingEntered
    );

    props.setIsAnyTodoBeingEdited(false);
  };

  return (
    <div className="mt-6 p-4 border rounded bg-gray-50">
      <div className="flex justify-between items-center">
        <h1 className="text-lg font-semibold">Edit Todo</h1>

        <button
          className="text-red-700"
          onClick={() => props.setIsAnyTodoBeingEdited(false)}
        >
          X
        </button>
      </div>

      <div className="mt-4 flex gap-3">
        <input
          className="border border-black px-4 py-2 rounded w-full"
          value={inputBeingEntered}
          onChange={(event) => setInputBeingEntered(event.target.value)}
        />

        <button
          className="px-4 py-2 bg-amber-100 border rounded cursor-pointer"
          onClick={submitEditedTodo}
        >
          Submit
        </button>
      </div>
    </div>
  );
};

export default EditTodoForm;