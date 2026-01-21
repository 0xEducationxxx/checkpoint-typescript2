import { useSelector } from "react-redux";
import { RootState } from "../store/store";
import Task from "./Task";

export default function ListTask() {
  const todos = useSelector((state: RootState) => state.todos.todos);

  return (
    <div className="list">
      {todos.map((todo) => (
        <Task key={todo.id} todo={todo} />
      ))}
    </div>
  );
}
