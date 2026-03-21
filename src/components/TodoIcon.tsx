import { ReactComponent as CheckSVG } from "../assets/check.svg";
import { ReactComponent as DeleteSVG } from "../assets/delete.svg";
import "../styles/TodoIcon.css";

type IconType = keyof typeof iconTypes;

type TodoIconProps = {
  type: IconType;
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
    <button
      className={`Icon-container Icon-container--${type}`}
      onClick={onClick}
      aria-label={`${type}`}
    >
      {iconTypes[type](color)}
    </button>
  );
}

export { TodoIcon };
