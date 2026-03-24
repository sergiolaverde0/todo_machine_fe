import { CompleteIcon } from "./CompleteIcon";
import { DeleteIcon } from "./DeleteIcon";
import "../styles/TodoItem.css";
import { EditIcon } from "./EditIcon";

type TodoItemProps = {
  id: number;
  text: string;
  completed: boolean;
  onComplete: () => void;
  onDelete: () => void;
  onEdit: () => void;
};

function TodoItem(props: TodoItemProps) {
  return (
    <li className="TodoItem">
      <CompleteIcon completed={props.completed} onComplete={props.onComplete} />
      <p className={`TodoItem-p ${props.completed && "TodoItem-p--complete"}`}>
        {props.text}
      </p>
      <DeleteIcon onDelete={props.onDelete} />
      <EditIcon color="gray" complete={props.completed} onEdit={props.onEdit} />
    </li>
  );
}

export { TodoItem };
