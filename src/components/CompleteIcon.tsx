import { TodoIcon } from "./TodoIcon";

type CompleteIconProps = {
  completed: boolean;
  onComplete: () => void;
};

function CompleteIcon({ completed, onComplete }: CompleteIconProps) {
  return (
    <TodoIcon
      type="check"
      color={completed ? "#4caf50" : "gray"}
      onClick={onComplete}
      disabled={completed}
    />
  );
}

export { CompleteIcon };
