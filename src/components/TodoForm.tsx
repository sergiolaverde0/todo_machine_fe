import React from "react";
import "../styles/TodoForm.css";
import { useNavigate } from "react-router-dom";
import { Todo } from "./TodoList";
import { useTodos } from "../hooks/useTodos";

type TodoFormProps = {
  todo?: Todo;
};

function TodoForm({ todo }: TodoFormProps) {
  const navigate = useNavigate();
  const [newTodoValue, setNewTodoValue] = React.useState("");
  const {
    stateUpdaters: { addTodo, editTodo },
  } = useTodos();

  React.useEffect(() => {
    if (todo && !newTodoValue) {
      setNewTodoValue(todo.text);
    }
  }, [todo, newTodoValue]);

  const onChange = (event: React.ChangeEvent<HTMLTextAreaElement>) => {
    setNewTodoValue(event.target.value);
  };
  const onCancel = () => {
    navigate("/");
  };
  const onSubmit = (event: React.SubmitEvent) => {
    event.preventDefault();
    if (todo) {
      editTodo(todo.id, newTodoValue);
    } else {
      addTodo(newTodoValue);
    }
    navigate("/");
  };

  return (
    <form onSubmit={onSubmit}>
      <label>{todo ? "Edit this TODO" : "Create a new TODO"}</label>
      <textarea
        value={newTodoValue}
        onChange={onChange}
        placeholder="Start tyyping here"
      />
      <div className="TodoForm-buttonContainer">
        <button
          type="button"
          className="TodoForm-button TodoForm-button--cancel"
          onClick={onCancel}
        >
          Abort
        </button>
        <button type="submit" className="TodoForm-button TodoForm-button--add">
          {todo ? "Update" : "Create"}
        </button>
      </div>
    </form>
  );
}

export { TodoForm };
