import "../styles/CreateTodoButton.css";

type CreateTodoButtonProps = {
  setOpenModal: React.Dispatch<React.SetStateAction<boolean>>;
};

function CreateTodoButton(props: CreateTodoButtonProps) {
  const onClickButton = () => {
    props.setOpenModal((prevState) => !prevState);
  };

  return (
    <button className="CreateTodoButton" onClick={onClickButton}>
      +
    </button>
  );
}

export { CreateTodoButton };
