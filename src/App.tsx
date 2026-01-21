import AddTask from "./components/AddTask";
import ListTask from "./components/ListTask";
import "./App.css";

export default function App() {
  return (
    <div className="container">
      <h1>📝 Todo App (TS + Redux)</h1>
      <AddTask />
      <ListTask />
    </div>
  );
}
