import { useNavigate } from "react-router-dom";
import "../styles/CreateTodoButton.css";

function CreateTodoButton() {
  const navigate = useNavigate();

  return (
    <button
      className="CreateTodoButton"
      onClick={() => navigate("/new")}
      aria-label="add"
    >
      +
    </button>
  );
}

export { CreateTodoButton };
