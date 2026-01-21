import { useState } from "react";
import { useDispatch } from "react-redux";
import { addTask } from "../store/todosSlice";
import { AppDispatch } from "../store/store";

export default function AddTask() {
  const [desc, setDesc] = useState("");
  const dispatch = useDispatch<AppDispatch>();

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!desc.trim()) return;
    dispatch(addTask(desc));
    setDesc("");
  };

  return (
    <form onSubmit={submit} className="addForm">
      <input
        value={desc}
        onChange={(e) => setDesc(e.target.value)}
        placeholder="Add new task..."
      />
      <button>Add</button>
    </form>
  );
}
