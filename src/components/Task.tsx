import { useDispatch } from "react-redux";
import { toggleTask, Todo } from "../store/todosSlice";
import { AppDispatch } from "../store/store";

interface Props {
  todo: Todo;
}

export default function Task({ todo }: Props) {
  const dispatch = useDispatch<AppDispatch>();

  return (
    <div className={`task ${todo.isDone ? "done" : ""}`}>
      <span>{todo.description}</span>
      <button onClick={() => dispatch(toggleTask(todo.id))}>
        {todo.isDone ? "Undo" : "Done"}
      </button>
    </div>
  );
}
