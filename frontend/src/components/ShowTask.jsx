import React, { useCallback, useEffect, useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import AppLayout from "./AppLayout";

const priorityWeight = {
    high: 3,
    medium: 2,
    low: 1,
};

const sortTasks = (tasks, sortBy) => {
    return [...tasks].sort((a, b) => {
        if (sortBy === "due_date") {
            return (a.due_date || "9999-12-31").localeCompare(b.due_date || "9999-12-31");
        }

        if (sortBy === "priority") {
            return (priorityWeight[b.priority] || 0) - (priorityWeight[a.priority] || 0);
        }

        if (sortBy === "status") {
            return (a.status || "").localeCompare(b.status || "");
        }

        if (sortBy === "title") {
            return (a.title || "").localeCompare(b.title || "");
        }

        if (sortBy === "oldest") {
            return (a.created_at || "").localeCompare(b.created_at || "");
        }

        return (b.created_at || "").localeCompare(a.created_at || "");
    });
};

const ShowTask = () => {
    const navigate = useNavigate();

    const [tasks, setTasks] = useState([]);
    const [loading, setLoading] = useState(true);
    const [message, setMessage] = useState("");
    const [sortBy, setSortBy] = useState("newest");

    const fetchTasks = useCallback(async () => {
        const token = localStorage.getItem("token");

        if (!token) {
            navigate("/login", { replace: true });
            return;
        }

        try {
            const response = await fetch(
                "http://localhost/toDoList/backend/apis/taskApi.php",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify({
                        action: "getTasks",
                        session_token: token,
                    }),
                }
            );

            const data = await response.json();

            if (!response.ok || !data.success) {
                setMessage(data.error || "Failed to fetch tasks");
                return;
            }

            setTasks(data.tasks || []);
        } catch (error) {
            console.error(error);
            setMessage("Network error");
        } finally {
            setLoading(false);
        }
    }, [navigate]);

    useEffect(() => {
        // eslint-disable-next-line react-hooks/set-state-in-effect
        fetchTasks();
    }, [fetchTasks]);

    const sortedTasks = useMemo(() => sortTasks(tasks, sortBy), [tasks, sortBy]);

    const deleteTask = async (taskId) => {
        const token = localStorage.getItem("token");

        try {
            const response = await fetch(
                "http://localhost/toDoList/backend/apis/taskApi.php",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify({
                        action: "delete",
                        session_token: token,
                        task_id: taskId,
                    }),
                }
            );

            const data = await response.json();

            if (!data.success) {
                setMessage(data.error || "Failed to delete task");
                return;
            }

            setTasks((prev) => prev.filter((t) => t.id !== taskId));
        } catch (error) {
            console.error(error);
            setMessage("Network error");
        }
    };

    const completeTask = async (taskId) => {
        const token = localStorage.getItem("token");

        try {
            const response = await fetch(
                "http://localhost/toDoList/backend/apis/taskApi.php",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify({
                        action: "complete",
                        session_token: token,
                        task_id: taskId,
                    }),
                }
            );

            const data = await response.json();

            if (!response.ok || !data.success) {
                setMessage(data.error || "Failed to complete task");
                return;
            }

            setTasks((prev) =>
                prev.map((task) =>
                    task.id === taskId ? { ...task, status: "completed" } : task
                )
            );
        } catch (error) {
            console.error(error);
            setMessage("Network error");
        }
    };

    if (loading) {
        return (
            <AppLayout eyebrow="Tasks" title="Show Tasks">
                <section className="panel">
                    <p className="empty-state">Loading tasks...</p>
                </section>
            </AppLayout>
        );
    }

    return (
        <AppLayout
            eyebrow="Tasks"
            title="Show Tasks"
            action={<Link to="/addTask" className="button primary-button">Add Task</Link>}
        >
            {message && <div className="notice error">{message}</div>}

            <section className="panel">
                <div className="toolbar">
                    <p>{tasks.length} task{tasks.length === 1 ? "" : "s"}</p>
                    <label>
                        Sort
                        <select value={sortBy} onChange={(event) => setSortBy(event.target.value)}>
                            <option value="newest">Newest first</option>
                            <option value="oldest">Oldest first</option>
                            <option value="due_date">Due date</option>
                            <option value="priority">Priority</option>
                            <option value="status">Status</option>
                            <option value="title">Title</option>
                        </select>
                    </label>
                </div>

                {tasks.length === 0 ? (
                    <div className="empty-state">
                        <h2>No Tasks Found</h2>
                        <p>Create your first task to get started.</p>
                    </div>
                ) : (
                    <div className="table-wrap">
                        <table className="task-table">
                            <thead>
                                <tr>
                                    <th>Title</th>
                                    <th>Description</th>
                                    <th>Category</th>
                                    <th>Priority</th>
                                    <th>Status</th>
                                    <th>Due Date</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>

                            <tbody>
                                {sortedTasks.map((task) => (
                                    <tr key={task.id}>
                                        <td>
                                            <strong>{task.title}</strong>
                                        </td>

                                        <td className="muted-cell">
                                            {task.description || "-"}
                                        </td>

                                        <td>
                                            {task.category || "-"}
                                        </td>

                                        <td>
                                            <span className={`pill priority-${task.priority}`}>
                                                {task.priority || "none"}
                                            </span>
                                        </td>

                                        <td>
                                            <span className={`pill ${task.status}`}>
                                                {task.status}
                                            </span>
                                        </td>

                                        <td>
                                            {task.due_date || "-"}
                                        </td>

                                        <td>
                                            <div className="row-actions">
                                                {task.status !== "completed" && (
                                                    <button
                                                        className="button small-button complete-button"
                                                        onClick={() => completeTask(task.id)}
                                                    >
                                                        Complete
                                                    </button>
                                                )}

                                                <button
                                                    className="button small-button"
                                                    onClick={() =>
                                                        navigate("/editTask", {
                                                            state: { task },
                                                        })
                                                    }
                                                >
                                                    Edit
                                                </button>

                                                <button
                                                    className="button small-button danger-button"
                                                    onClick={() => deleteTask(task.id)}
                                                >
                                                    Delete
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </section>
        </AppLayout>
    );
};

export default ShowTask;
