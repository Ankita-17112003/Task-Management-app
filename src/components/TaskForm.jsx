import React, { useEffect, useState } from "react";

const TaskForm = ({ onSubmit, editTask }) => {
  const [task, setTask] = useState({
    taskTitle: "",
    taskDescription: "",
    taskStatus: "Pending",
    priority: "Low",
    dueDate: "",
  });

   useEffect(() => {
    if (editTask) {
      setTask(editTask);
    }
  }, [editTask]);

  const handleChange = (e) => {
    setTask({
      ...task,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();         
    onSubmit(task);             

    setTask({
      taskTitle: "",
      taskDescription: "",
      taskStatus: "Pending",
      priority: "Low",
      dueDate: ""
    });
  };
  return (
    <>
      <form onSubmit={handleSubmit}>
        <h5 className="mb-3">{editTask ? "Update Task" : "Add Task"}</h5>

        <input
          type="text"
          className="form-control mb-2"
          name="taskTitle"
          placeholder="Task Title"
          value={task.taskTitle}
          onChange={handleChange}
          required
        />

        <textarea
          className="form-control mb-2"
          name="taskDescription"
          placeholder="Task Description"
          value={task.taskDescription}
          onChange={handleChange}
          required
        />

        <div className="row mb-2">
          <div className="col">
            <select
              className="form-select"
              name="taskStatus"
              value={task.taskStatus}
              onChange={handleChange}
            >
              <option>Pending</option>
              <option>In Progress</option>
              <option>Completed</option>
            </select>
          </div>

          <div className="col">
            <select
              className="form-select"
              name="priority"
              value={task.priority}
              onChange={handleChange}
            >
              <option>Low</option>
              <option>Medium</option>
              <option>High</option>
            </select>
          </div>

          <div className="col">
            <input
              type="date"
              className="form-control"
              name="dueDate"
              value={task.dueDate}
              onChange={handleChange}
              required
            />
          </div>
        </div>

        <button className="btn btn-primary mb-4">
          {editTask ? "Update Task" : "Add Task"}
        </button> 
      </form>
    </>
  );
};

export default TaskForm;
