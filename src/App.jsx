
import { useState } from "react";
import "./App.css";

function App() {
  const [tasks, setTasks] = useState([
    {
      id: 1,
      title: "Learn Linux fundamentals",
      completed: true,
      priority: "high",
    },
    {
      id: 2,
      title: "Understand Git and GitHub",
      completed: false,
      priority: "medium",
    },
    {
      id: 3,
      title: "Learn Docker basics",
      completed: false,
      priority: "low",
    },
  ]);

  const [newTask, setNewTask] = useState("");
  const [newPriority, setNewPriority] = useState("medium");
  const [filter, setFilter] = useState("all");

  // Add a new task
  function addTask(event) {
    event.preventDefault();

    if (!newTask.trim()) return;

    const task = {
      id: Date.now(),
      title: newTask.trim(),
      completed: false,
      priority: newPriority,
    };

    setTasks([...tasks, task]);
    setNewTask("");
    setNewPriority("medium");
  }

  // Mark task as completed or pending
  function toggleTask(id) {
    setTasks(
      tasks.map((task) =>
        task.id === id
          ? { ...task, completed: !task.completed }
          : task
      )
    );
  }

  // Delete a task
  function deleteTask(id) {
    setTasks(tasks.filter((task) => task.id !== id));
  }

  // Filter tasks
  const filteredTasks = tasks.filter((task) => {
    if (filter === "completed") return task.completed;
    if (filter === "pending") return !task.completed;
    return true;
  });

  const completedCount = tasks.filter(
    (task) => task.completed
  ).length;

  const pendingCount = tasks.length - completedCount;

  return (
    <div className="app">
      <aside className="sidebar">
        <h2>CloudTask</h2>
        <p>Workspace</p>
        <div className="nav-item active">Dashboard</div>
        <div className="nav-item">My Tasks</div>
        <div className="nav-item">Settings</div>
        <div className="sidebar-footer">
          DevOps Learning Project
        </div>
      </aside>

      <main className="main-content">
        <header className="header">
          <div>
            <h1>Dashboard</h1>
            <p>Manage your daily development tasks.</p>
          </div>
          <span className="profile">AM</span>
        </header>

        <section className="stats">
          <div className="stat-card">
            <p>Total Tasks</p>
            <h2>{tasks.length}</h2>
          </div>

          <div className="stat-card">
            <p>Completed</p>
            <h2>{completedCount}</h2>
          </div>

          <div className="stat-card">
            <p>Pending</p>
            <h2>{pendingCount}</h2>
          </div>
        </section>

        <section className="task-section">
          <h2>My Tasks</h2>

          <form onSubmit={addTask} className="task-form">
            <input
              type="text"
              placeholder="Enter a new task..."
              value={newTask}
              onChange={(event) =>
                setNewTask(event.target.value)
              }
            />

            <select
              value={newPriority}
              onChange={(event) =>
                setNewPriority(event.target.value)
              }
            >
              <option value="low">Low Priority</option>
              <option value="medium">Medium Priority</option>
              <option value="high">High Priority</option>
            </select>

            <button type="submit">Add Task</button>
          </form>

          <div className="filters">
            {["all", "pending", "completed"].map((item) => (
              <button
                key={item}
                className={filter === item ? "selected" : ""}
                onClick={() => setFilter(item)}
              >
                {item.charAt(0).toUpperCase() + item.slice(1)}
              </button>
            ))}
          </div>

          <div className="task-list">
            {filteredTasks.length === 0 ? (
              <p className="empty">No tasks found.</p>
            ) : (
              filteredTasks.map((task) => (
                <div className="task-item" key={task.id}>
                  <label>
                    <input
                      type="checkbox"
                      checked={task.completed}
                      onChange={() => toggleTask(task.id)}
                    />

                    <span className={task.completed ? "done" : ""}>
                      {task.title}
                    </span>
                  </label>

                  <span className={`priority ${task.priority}`}>
                    {task.priority.toUpperCase()}
                  </span>

                  <button
                    className="delete-button"
                    onClick={() => deleteTask(task.id)}
                  >
                    Delete
                  </button>
                </div>
              ))
            )}
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;
