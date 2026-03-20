import React from "react";
import "../styles/TodoForm.css";

type TodoFormProps = {
  addTodo: (text: string) => void;
  setOpenModal: React.Dispatch<React.SetStateAction<boolean>>;
};

function TodoForm({ addTodo, setOpenModal }: TodoFormProps) {
  const [newTodoValue, setNewTodoValue] = React.useState("");

  const onChange = (event: React.ChangeEvent<HTMLTextAreaElement>) => {
    setNewTodoValue(event.target.value);
  };
  const onCancel = () => {
    setOpenModal(false);
  };
  const onSubmit = (event: React.SubmitEvent) => {
    event.preventDefault();
    addTodo(newTodoValue);
    setOpenModal(false);
  };

  return (
    <form onSubmit={onSubmit}>
      <label>Escribe tu nuevo TODO</label>
      <textarea
        value={newTodoValue}
        onChange={onChange}
        placeholder="Cortar la cebolla oara el almuerzo"
      />
      <div className="TodoForm-buttonContainer">
        <button
          type="button"
          className="TodoForm-button TodoForm-button--cancel"
          onClick={onCancel}
        >
          Cancelar
        </button>
        <button type="submit" className="TodoForm-button TodoForm-button--add">
          Añadir
        </button>
      </div>
    </form>
  );
}

export { TodoForm };
