import React, { useEffect, useState } from "react";
import TaskForm from "../components/TaskForm";
import TaskTable from "../components/TaskTable";
import { getTasks, addTask, updateTask, deleteTask } from "../services/api";

const Tasks = () => {
  const [tasks, setTasks] = useState([]);
  const [editTask, setEditTask] = useState(null);

  const fetchTasks = async () => {
    const res = await getTasks();
    setTasks(res.data);
  };
  useEffect(() => {
    fetchTasks();
  }, []);

  const handleSubmit = async (task) => {
    if (editTask) {
      await updateTask(editTask.id, task);
      setEditTask(null);
    } else {
      await addTask(task);
    }

    fetchTasks();
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure?")) {
      await deleteTask(id);
      fetchTasks();
    }
  };

  return (
    <>
      <div className="container">
        <TaskForm onSubmit={handleSubmit} editTask={editTask} />
        <TaskTable tasks={tasks} onEdit={setEditTask} onDelete={handleDelete} />
      </div>
    </>
  );
};

export default Tasks;
