
import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import API from "../services/api";

const initialForm = {
  title: "",
  description: "",
  priority: "Medium",
  status: "Pending",
  dueDate: "",
};

const Tasks = () => {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState(initialForm);
  const [formError, setFormError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const [editingTaskId, setEditingTaskId] = useState(null);

  // FETCH TASKS
  const fetchTasks = async () => {
    try {
      setError("");

      const response = await API.get("/tasks");
      setTasks(response.data.tasks || []);
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to load tasks."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  // HANDLE FORM INPUT CHANGES
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // CREATE OR UPDATE TASK
  const handleSubmit = async (e) => {
    e.preventDefault();

    setFormError("");
    setSubmitting(true);

    try {
      if (editingTaskId) {
        await API.put(`/tasks/${editingTaskId}`, formData);
      } else {
        await API.post("/tasks", formData);
      }

      await fetchTasks();

      setFormData(initialForm);
      setEditingTaskId(null);
      setShowModal(false);
    } catch (err) {
      setFormError(
        err.response?.data?.message || "Unable to save task."
      );
    } finally {
      setSubmitting(false);
    }
  };

  // EDIT TASK
  const handleEdit = (task) => {
    setEditingTaskId(task._id);

    setFormData({
      title: task.title || "",
      description: task.description || "",
      priority: task.priority || "Medium",
      status: task.status || "Pending",
      dueDate: task.dueDate
        ? new Date(task.dueDate).toISOString().split("T")[0]
        : "",
    });

    setFormError("");
    setShowModal(true);
  };

  // DELETE TASK
  const handleDelete = async (taskId) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this task?"
    );

    if (!confirmDelete) {
      return;
    }

    try {
      setError("");

      await API.delete(`/tasks/${taskId}`);

      await fetchTasks();
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to delete task."
      );
    }
  };

  // CLOSE MODAL
  const handleCloseModal = () => {
    setShowModal(false);
    setFormData(initialForm);
    setEditingTaskId(null);
    setFormError("");
  };

  // SEARCH AND FILTER TASKS
  const filteredTasks = tasks.filter((task) => {
    const matchesSearch =
      task.title.toLowerCase().includes(search.toLowerCase()) ||
      (task.description || "")
        .toLowerCase()
        .includes(search.toLowerCase());

    const matchesFilter =
      filter === "All" || task.status === filter;

    return matchesSearch && matchesFilter;
  });

  // TASK STATISTICS
  const stats = [
    {
      label: "Total Tasks",
      count: tasks.length,
    },
    {
      label: "Pending",
      count: tasks.filter(
        (task) => task.status === "Pending"
      ).length,
    },
    {
      label: "In Progress",
      count: tasks.filter(
        (task) => task.status === "In Progress"
      ).length,
    },
    {
      label: "Completed",
      count: tasks.filter(
        (task) => task.status === "Completed"
      ).length,
    },
  ];

  return (
    <div className="dashboard-layout">
      <Navbar />

      <main className="dashboard-content tasks-page">

        {/* PAGE HEADER */}
        <header className="dashboard-header tasks-header">
          <div>
            <h1>My Tasks</h1>
            <p>Manage and track all your tasks in one place.</p>
          </div>

          <button
            className="add-task-btn"
            onClick={() => {
              setFormData(initialForm);
              setEditingTaskId(null);
              setFormError("");
              setShowModal(true);
            }}
          >
            + Add New Task
          </button>
        </header>

        {/* TASK STATISTICS */}
        <section className="stats-grid">
          {stats.map((stat) => (
            <div className="stat-card" key={stat.label}>
              <p>{stat.label}</p>
              <h2>{stat.count}</h2>
            </div>
          ))}
        </section>

        {/* SEARCH AND FILTER */}
        <section className="tasks-toolbar">
          <input
            type="text"
            placeholder="Search tasks..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="task-search"
          />

          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="task-filter"
          >
            <option value="All">All Tasks</option>
            <option value="Pending">Pending</option>
            <option value="In Progress">In Progress</option>
            <option value="Completed">Completed</option>
          </select>
        </section>

        {/* TASK LIST */}
        <section className="tasks-list-section">
          <h2>All Tasks</h2>

          {loading ? (
            <p className="tasks-message">Loading tasks...</p>
          ) : error ? (
            <div className="error-message">{error}</div>
          ) : filteredTasks.length === 0 ? (
            <div className="empty-tasks">
              <h3>No tasks found</h3>
              <p>
                {search || filter !== "All"
                  ? "Try changing your search or filter."
                  : "Click Add New Task to create your first task."}
              </p>
            </div>
          ) : (
            <div className="tasks-grid">
              {filteredTasks.map((task) => (
                <div className="task-card" key={task._id}>

                  {/* TASK TITLE AND PRIORITY */}
                  <div className="task-card-header">
                    <h3>{task.title}</h3>

                    <span
                      className={`task-priority priority-${task.priority.toLowerCase()}`}
                    >
                      {task.priority}
                    </span>
                  </div>

                  {/* DESCRIPTION */}
                  <p className="task-description">
                    {task.description || "No description provided."}
                  </p>

                  {/* DUE DATE */}
                  <div className="task-due-date">
                    <span>Due Date:</span>{" "}
                    {new Date(task.dueDate).toLocaleDateString()}
                  </div>

                  {/* STATUS AND ACTION BUTTONS */}
                  <div className="task-actions">
                    <span
                      className={`task-status ${
                        task.status === "Completed"
                          ? "status-completed"
                          : task.status === "In Progress"
                          ? "status-progress"
                          : "status-pending"
                      }`}
                    >
                      {task.status}
                    </span>

                    <div className="task-buttons">
                      <button
                        className="edit-task-btn"
                        onClick={() => handleEdit(task)}
                      >
                        Edit
                      </button>

                      <button
                        className="delete-task-btn"
                        onClick={() => handleDelete(task._id)}
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* CREATE / EDIT TASK MODAL */}
        {showModal && (
          <div className="modal-overlay">
            <div className="task-modal">

              <div className="modal-header">
                <div>
                  <h2>
                    {editingTaskId
                      ? "Edit Task"
                      : "Create New Task"}
                  </h2>

                  <p>
                    {editingTaskId
                      ? "Update your task details."
                      : "Enter the details of your new task."}
                  </p>
                </div>

                <button
                  className="modal-close-btn"
                  onClick={handleCloseModal}
                  type="button"
                >
                  &times;
                </button>
              </div>

              <form onSubmit={handleSubmit}>

                {/* TITLE */}
                <div className="form-group">
                  <label>Task Title *</label>

                  <input
                    type="text"
                    name="title"
                    placeholder="Enter task title"
                    value={formData.title}
                    onChange={handleChange}
                    maxLength={100}
                    required
                  />
                </div>

                {/* DESCRIPTION */}
                <div className="form-group">
                  <label>Description</label>

                  <textarea
                    name="description"
                    placeholder="Enter task description"
                    value={formData.description}
                    onChange={handleChange}
                    maxLength={500}
                    rows="3"
                  />
                </div>

                {/* PRIORITY AND STATUS */}
                <div className="form-row">
                  <div className="form-group">
                    <label>Priority</label>

                    <select
                      name="priority"
                      value={formData.priority}
                      onChange={handleChange}
                    >
                      <option value="Low">Low</option>
                      <option value="Medium">Medium</option>
                      <option value="High">High</option>
                    </select>
                  </div>

                  <div className="form-group">
                    <label>Status</label>

                    <select
                      name="status"
                      value={formData.status}
                      onChange={handleChange}
                    >
                      <option value="Pending">Pending</option>
                      <option value="In Progress">In Progress</option>
                      <option value="Completed">Completed</option>
                    </select>
                  </div>
                </div>

                {/* DUE DATE */}
                <div className="form-group">
                  <label>Due Date *</label>

                  <input
                    type="date"
                    name="dueDate"
                    value={formData.dueDate}
                    onChange={handleChange}
                    min={new Date().toLocaleDateString("en-CA")}
                    required
                  />
                </div>

                {/* FORM ERROR */}
                {formError && (
                  <div className="error-message">
                    {formError}
                  </div>
                )}

                {/* MODAL BUTTONS */}
                <div className="modal-actions">
                  <button
                    type="button"
                    className="cancel-btn"
                    onClick={handleCloseModal}
                  >
                    Cancel
                  </button>

                  <button
                    type="submit"
                    className="submit-task-btn"
                    disabled={submitting}
                  >
                    {submitting
                      ? "Saving..."
                      : editingTaskId
                      ? "Update Task"
                      : "Create Task"}
                  </button>
                </div>

              </form>
            </div>
          </div>
        )}

      </main>
    </div>
  );
};

export default Tasks;




