
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import Navbar from "../components/Navbar";
import API from "../services/api";

const Dashboard = () => {
  const { user } = useAuth();

  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch tasks from backend
  useEffect(() => {
    const fetchTasks = async () => {
      try {
        const response = await API.get("/tasks");
        setTasks(response.data.tasks || []);
      } catch (err) {
        setError(
          err.response?.data?.message ||
          "Unable to load task statistics."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchTasks();
  }, []);

  // Task statistics
  const totalTasks = tasks.length;

  const completedTasks = tasks.filter(
    (task) => task.status === "Completed"
  ).length;

  const pendingTasks = tasks.filter(
    (task) => task.status === "Pending"
  ).length;

  const inProgressTasks = tasks.filter(
    (task) => task.status === "In Progress"
  ).length;

  const completionPercentage =
    totalTasks === 0
      ? 0
      : Math.round((completedTasks / totalTasks) * 100);

  // Compare dates using YYYY-MM-DD
  const today = new Date().toLocaleDateString("en-CA");

  const getDateString = (date) => {
    return new Date(date).toISOString().split("T")[0];
  };

  // Overdue tasks
  const overdueTasks = tasks
    .filter(
      (task) =>
        task.status !== "Completed" &&
        getDateString(task.dueDate) < today
    )
    .sort(
      (a, b) =>
        new Date(a.dueDate) - new Date(b.dueDate)
    );

  // Upcoming tasks (today and future)
  const upcomingTasks = tasks
    .filter(
      (task) =>
        task.status !== "Completed" &&
        getDateString(task.dueDate) >= today
    )
    .sort(
      (a, b) =>
        new Date(a.dueDate) - new Date(b.dueDate)
    )
    .slice(0, 5);

  // Recently created tasks
  const recentTasks = [...tasks]
    .sort(
      (a, b) =>
        new Date(b.createdAt || b.updatedAt || 0) -
        new Date(a.createdAt || a.updatedAt || 0)
    )
    .slice(0, 5);

  // Priority distribution
  const priorityStats = [
    {
      label: "High Priority",
      count: tasks.filter(
        (task) => task.priority === "High"
      ).length,
      className: "priority-high",
    },
    {
      label: "Medium Priority",
      count: tasks.filter(
        (task) => task.priority === "Medium"
      ).length,
      className: "priority-medium",
    },
    {
      label: "Low Priority",
      count: tasks.filter(
        (task) => task.priority === "Low"
      ).length,
      className: "priority-low",
    },
  ];

  // Main statistics cards
  const stats = [
    {
      label: "Total Tasks",
      count: totalTasks,
      className: "dashboard-total",
    },
    {
      label: "Pending",
      count: pendingTasks,
      className: "dashboard-pending",
    },
    {
      label: "In Progress",
      count: inProgressTasks,
      className: "dashboard-progress",
    },
    {
      label: "Completed",
      count: completedTasks,
      className: "dashboard-completed",
    },
  ];

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  return (
    <div className="dashboard-layout">
      <Navbar />

      <main className="dashboard-content dashboard-page">

        {/* HEADER */}
        <header className="dashboard-header">
          <h1>Dashboard</h1>
          <p>Welcome back, {user?.name || "User"}!</p>
        </header>

        {loading ? (
          <p className="dashboard-message">
            Loading your dashboard...
          </p>
        ) : error ? (
          <div className="error-message">{error}</div>
        ) : (
          <>
            {/* STATISTICS CARDS */}
            <section className="stats-grid">
              {stats.map((stat) => (
                <div
                  className={`stat-card ${stat.className}`}
                  key={stat.label}
                >
                  <p>{stat.label}</p>
                  <h2>{stat.count}</h2>
                </div>
              ))}
            </section>

            {/* COMPLETION PROGRESS */}
            <section className="dashboard-panel completion-panel">
              <div className="panel-heading">
                <div>
                  <h2>Task Completion Progress</h2>
                  <p>Track your overall productivity.</p>
                </div>

                <h2 className="completion-percentage">
                  {completionPercentage}%
                </h2>
              </div>

              <div className="progress-track">
                <div
                  className="progress-fill"
                  style={{
                    width: `${completionPercentage}%`,
                  }}
                />
              </div>

              <p className="progress-caption">
                {completedTasks} out of {totalTasks} tasks completed
              </p>
            </section>

            {/* OVERDUE TASKS */}
            <section className="dashboard-panel">
              <div className="panel-heading">
                <div>
                  <h2>Overdue Tasks</h2>
                  <p>Tasks that have passed their due date.</p>
                </div>

                <span className="dashboard-count overdue-count">
                  {overdueTasks.length}
                </span>
              </div>

              {overdueTasks.length === 0 ? (
                <p className="dashboard-empty">
                  Great! You have no overdue tasks.
                </p>
              ) : (
                <div className="dashboard-task-list">
                  {overdueTasks.slice(0, 5).map((task) => (
                    <div
                      className="dashboard-task-item"
                      key={task._id}
                    >
                      <div className="dashboard-task-info">
                        <h3>{task.title}</h3>
                        <p>
                          Due: {formatDate(task.dueDate)}
                        </p>
                      </div>

                      <span className="dashboard-status status-overdue">
                        Overdue
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </section>

            {/* UPCOMING DEADLINES */}
            <section className="dashboard-panel">
              <div className="panel-heading">
                <div>
                  <h2>Upcoming Deadlines</h2>
                  <p>Your next five pending or in-progress tasks.</p>
                </div>

                <Link to="/tasks" className="dashboard-link">
                  View All
                </Link>
              </div>

              {upcomingTasks.length === 0 ? (
                <p className="dashboard-empty">
                  No upcoming deadlines.
                </p>
              ) : (
                <div className="dashboard-task-list">
                  {upcomingTasks.map((task) => (
                    <div
                      className="dashboard-task-item"
                      key={task._id}
                    >
                      <div className="dashboard-task-info">
                        <h3>{task.title}</h3>
                        <p>
                          Due: {formatDate(task.dueDate)}
                        </p>
                      </div>

                      <span
                        className={`dashboard-status ${
                          task.status === "In Progress"
                            ? "status-progress"
                            : "status-pending"
                        }`}
                      >
                        {task.status}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </section>

            {/* RECENT TASKS AND PRIORITY */}
            <div className="dashboard-bottom-grid">

              {/* RECENT TASKS */}
              <section className="dashboard-panel">
                <div className="panel-heading">
                  <div>
                    <h2>Recent Tasks</h2>
                    <p>Your latest created tasks.</p>
                  </div>

                  <Link to="/tasks" className="dashboard-link">
                    View All
                  </Link>
                </div>

                {recentTasks.length === 0 ? (
                  <p className="dashboard-empty">
                    No tasks created yet.
                  </p>
                ) : (
                  <div className="dashboard-task-list">
                    {recentTasks.map((task) => (
                      <div
                        className="dashboard-task-item"
                        key={task._id}
                      >
                        <div className="dashboard-task-info">
                          <h3>{task.title}</h3>
                          <p>{task.priority} Priority</p>
                        </div>

                        <span
                          className={`dashboard-status ${
                            task.status === "Completed"
                              ? "status-completed"
                              : task.status === "In Progress"
                              ? "status-progress"
                              : "status-pending"
                          }`}
                        >
                          {task.status}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </section>

              {/* PRIORITY OVERVIEW */}
              <section className="dashboard-panel">
                <div className="panel-heading">
                  <div>
                    <h2>Priority Overview</h2>
                    <p>Tasks grouped by priority.</p>
                  </div>
                </div>

                <div className="priority-overview">
                  {priorityStats.map((priority) => (
                    <div
                      className="priority-row"
                      key={priority.label}
                    >
                      <div className="priority-row-heading">
                        <span>
                          <span
                            className={`priority-dot ${priority.className}`}
                          />
                          {priority.label}
                        </span>

                        <strong>{priority.count}</strong>
                      </div>

                      <div className="priority-track">
                        <div
                          className={`priority-fill ${priority.className}`}
                          style={{
                            width: `${
                              totalTasks === 0
                                ? 0
                                : (priority.count / totalTasks) * 100
                            }%`,
                          }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            </div>

          </>
        )}
      </main>
    </div>
  );
};

export default Dashboard;


