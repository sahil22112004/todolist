import { useEffect, useState } from "react";
import AddTask from "./components/AddTask";
import TaskList from "./components/TaskList";
import DeletedTaskList from "./components/DeletedTaskList";
import "./App.css";

function App() {

  const [tasks, setTasks] = useState([]);
  const [deletedTasks, setDeletedTasks] = useState([]);
  const [page, setPage] = useState("all");


  useEffect(() => {
    setTasks(JSON.parse(localStorage.getItem("tasks")) || []);
    setDeletedTasks(JSON.parse(localStorage.getItem("deletedTasks")) || []);
  }, []);

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  useEffect(() => {
    localStorage.setItem("deletedTasks", JSON.stringify(deletedTasks));
  }, [deletedTasks]);

  const addTask = (name) => {
    setTasks([{ 
      id: Date.now(), 
      name, completed: 
      false }, ...tasks]);
  };

  const toggleTask = (id) => {
    setTasks(
      tasks.map((t) =>
        t.id === id ? { ...t, completed: !t.completed } : t
      )
    );
  };

  const deleteTask = (id) => {
    const task = tasks.find((t) => t.id === id);
    if (!task.completed) return;

    setDeletedTasks([...deletedTasks, task]);
    setTasks(tasks.filter((t) => t.id !== id));
  };

  const restoreTask = (id) => {
    const task = deletedTasks.find((t) => t.id === id);
    setTasks([{ ...task, completed: false }, ...tasks]);
    setDeletedTasks(deletedTasks.filter((t) => t.id !== id));
  };

  return (
    <div className="app-container">
      <h2 className="app-title">Todo List</h2>

      <AddTask addTask={addTask} />

      <div className="tabs">
        <button
          className={page === "all" ? "active" : ""}
          onClick={() => setPage("all")}
        >
          All
        </button>
        <button
          className={page === "deleted" ? "active" : ""}
          onClick={() => setPage("deleted")}
        >
          Deleted
        </button>
      </div>

      {page === "all" && (
        <TaskList
          tasks={tasks}
          toggleTask={toggleTask}
          deleteTask={deleteTask}
        />
      )}

      {page === "deleted" && (
        <DeletedTaskList
          deletedTasks={deletedTasks}
          restoreTask={restoreTask}
        />
      )}
    </div>
  );
}

export default App;
