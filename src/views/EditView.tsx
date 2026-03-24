import { useParams } from "react-router-dom";
import { TodoForm } from "../components/TodoForm";
import { useTodos } from "../hooks/useTodos";
import { TodoLoading } from "../components/TodoLoading";

const EditView = () => {
  const { pk } = useParams();
  const {
    state: { getTodo, loading },
  } = useTodos();
  const current = getTodo(parseInt(pk!));
  if (loading) {
    return <TodoLoading />;
  }
  return (
    <>
      <TodoForm todo={current} />
    </>
  );
};

export { EditView };
