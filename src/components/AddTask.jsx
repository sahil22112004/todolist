import { useState } from "react";
import "./AddTask.css";

const AddTask = ({ addTask }) => {
  const [taskName, setTaskName] = useState("");

  const handleAdd = () => {
    if (taskName.trim() === "") return;
    addTask(taskName);
    setTaskName("");
  };

  return (
    <div className="add-task">
      <input
        placeholder="Search todos..."
        value={taskName}
        onChange={(e) => setTaskName(e.target.value)}
      />
      <button onClick={handleAdd}>+ Add</button>
    </div>
  );
};

export default AddTask;
