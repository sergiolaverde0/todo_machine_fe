import { ReactComponent as CheckSVG } from "../assets/check.svg";
import { ReactComponent as DeleteSVG } from "../assets/delete.svg";
import "../styles/TodoIcon.css";

type TodoIconProps = {
  type: "check" | "delete";
  color?: string;
  onClick: any;
};

const iconTypes = {
  check: (color: string) => (
    <CheckSVG className="Icon-svg Icon-svg--check" fill={color} />
  ),
  delete: (color: string) => (
    <DeleteSVG className="Icon-svg Icon-svg--delete" fill={color} />
  ),
};

function TodoIcon({ type, color = "gray", onClick }: TodoIconProps) {
  return (
    <span
      className={`Icon-container Icon-container--${type}`}
      onClick={onClick}
    >
      {iconTypes[type](color)}
    </span>
  );
}

export { TodoIcon };
