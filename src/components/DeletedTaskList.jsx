import "./DeletedTaskList.css";

const DeletedTaskList = ({ deletedTasks, restoreTask }) => {
  return (
    <div>
      {deletedTasks.length === 0 && <p>No deleted tasks</p>}
      {deletedTasks.map((task) => (
        <div className="deleted-item" key={task.id}>
          <span>{task.name}</span>
          <button onClick={() => restoreTask(task.id)}>Restore</button>
        </div>
      ))}
    </div>
  );
};

export default DeletedTaskList;
