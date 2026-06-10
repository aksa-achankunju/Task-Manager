import { useEffect, useState } from "react";
import API from "../services/api";
import "../App.css";
import {
  FaTasks,
  FaCheckCircle,
  FaTrash,
  FaSignOutAlt,
} from "react-icons/fa";

function Dashboard() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const fetchTasks = async () => {
    try {
      const res = await API.get("/tasks");
      setTasks(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const addTask = async () => {
    if (!title) {
      alert("Please enter a task title");
      return;
    }

    try {
      await API.post("/tasks", {
        title,
        description,
      });

      setTitle("");
      setDescription("");

      fetchTasks();
    } catch (error) {
      console.log(error);
    }
  };

  const deleteTask = async (id) => {
    try {
      await API.delete(`/tasks/${id}`);
      fetchTasks();
    } catch (error) {
      console.log(error);
    }
  };

  const markCompleted = async (id) => {
    try {
      await API.put(`/tasks/${id}`, {
        status: "Completed",
      });

      fetchTasks();
    } catch (error) {
      console.log(error);
    }
  };

  const logout = () => {
    localStorage.removeItem("token");
    window.location.href = "/";
  };

  const completedTasks = tasks.filter(
    (task) => task.status === "Completed"
  ).length;

  return (
    <div className="dashboard">
      <button
        className="logout-btn"
        onClick={logout}
      >
        <FaSignOutAlt /> Logout
      </button>

      <h1>🚀 Task Manager</h1>

      <div className="stats-container">
        <div className="stat-card">
          <FaTasks size={35} />
          <h2>{tasks.length}</h2>
          <p>Total Tasks</p>
        </div>

        <div className="stat-card">
          <FaCheckCircle size={35} />
          <h2>{completedTasks}</h2>
          <p>Completed Tasks</p>
        </div>
      </div>

      <div className="form-section">
        <input
          type="text"
          placeholder="Enter Task Title"
          value={title}
          onChange={(e) =>
            setTitle(e.target.value)
          }
        />

        <input
          type="text"
          placeholder="Enter Description"
          value={description}
          onChange={(e) =>
            setDescription(e.target.value)
          }
        />

        <button
          className="add-btn"
          onClick={addTask}
        >
          Add Task
        </button>
      </div>

      <div className="tasks-container">
        <h2>My Tasks</h2>

        {tasks.length === 0 ? (
          <p>No tasks available.</p>
        ) : (
          tasks.map((task) => (
            <div
              key={task._id}
              className="task-card"
            >
              <h3>{task.title}</h3>

              <p>{task.description}</p>

              <p
                className={
                  task.status === "Completed"
                    ? "completed"
                    : "pending"
                }
              >
                Status: {task.status}
              </p>

              <div className="btn-group">
                <button
                  className="complete-btn"
                  onClick={() =>
                    markCompleted(task._id)
                  }
                >
                  <FaCheckCircle />
                  Complete
                </button>

                <button
                  className="delete-btn"
                  onClick={() =>
                    deleteTask(task._id)
                  }
                >
                  <FaTrash />
                  Delete
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default Dashboard;