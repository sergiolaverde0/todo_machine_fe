import { TodoIcon } from "./TodoIcon";

function DeleteIcon({ onDelete }: { onDelete: () => void }) {
  return <TodoIcon type="delete" onClick={onDelete} />;
}

export { DeleteIcon };
