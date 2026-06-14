import { useEffect, useState } from "react";
import API from "../utils/api.js";
import { today, formatDate } from "../utils/date.js";

function Tasks() {
  const [tasks, setTasks] = useState([]);
  const [form, setForm] = useState({ title: "", description: "", date: today(), priority: "" });

  useEffect(() => { fetchTasks(); }, []);

  const fetchTasks = async () => {
    const res = await API.get("/tasks");
    setTasks(res.data);
  };

  const addTask = async (e) => {
    e.preventDefault();
    if (!form.title.trim()) return alert("Task title is required");
    await API.post("/tasks", form);
    setForm({ title: "", description: "", date: today(), priority: "" });
    fetchTasks();
  };

  const toggleTask = async (task) => {
    await API.put(`/tasks/${task._id}`, { isCompleted: !task.isCompleted });
    fetchTasks();
  };

  const deleteTask = async (id) => {
    await API.delete(`/tasks/${id}`);
    fetchTasks();
  };

  return (
    <div>
      <h1>To-Do List</h1>
      <form className="card form" onSubmit={addTask}>
        <input placeholder="Task title *" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
        <input placeholder="Description optional" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
        <input type="date" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} />
        <input placeholder="Priority optional" value={form.priority} onChange={(e) => setForm({ ...form, priority: e.target.value })} />
        <button>Add Task</button>
      </form>

      <div className="list">
        {tasks.map((task) => (
          <div className="card row" key={task._id}>
            <div>
              <h3 className={task.isCompleted ? "done" : ""}>{task.title}</h3>
              <p>{task.description}</p>
              <small>{formatDate(task.date)} {task.priority && `| ${task.priority}`}</small>
            </div>
            <div className="actions">
              <button onClick={() => toggleTask(task)}>{task.isCompleted ? "Undo" : "✓ Done"}</button>
              <button className="danger" onClick={() => deleteTask(task._id)}>Delete</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Tasks;
