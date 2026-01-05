import "./TaskItem.css";

const TaskItem = ({ task, toggleTask, deleteTask }) => {
  return (
    <div className="task-item">
      <div className="task-left">
        <input
          type="checkbox"
          checked={task.completed}
          onChange={() => toggleTask(task.id)}
        />
        <span className={task.completed ? "done" : ""}>
          {task.name}
        </span>
      </div>

      {task.completed && (
        <button onClick={() => deleteTask(task.id)}>Delete</button>
      )}
    </div>
  );
};

export default TaskItem;
