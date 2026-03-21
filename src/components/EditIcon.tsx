import { ReactComponent as EditSVG } from "../assets/edit.svg";

type EditIconProps = {
  color: string;
  complete: boolean;
  onEdit: () => void;
};

function EditIcon({ color, complete, onEdit }: EditIconProps) {
  if (complete) {
    return null;
  }
  return (
    <button
      onClick={onEdit}
      className="Icon-container Icon-container--edit"
      aria-label="edit"
    >
      <EditSVG className="Icon-svg Icon-svg--edit" fill={color} />
    </button>
  );
}

export { EditIcon };
