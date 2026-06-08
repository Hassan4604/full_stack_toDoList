import React, { useCallback, useEffect, useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import AppLayout from "./AppLayout";

const getStoredUser = () => {
    try {
        return JSON.parse(localStorage.getItem("user")) || {};
    } catch {
        return {};
    }
};

const getLocalDate = () => {
    const now = new Date();
    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, "0");
    const day = String(now.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
};

const Dashboard = () => {
    const navigate = useNavigate();
    const [tasks, setTasks] = useState([]);
    const [loading, setLoading] = useState(true);
    const [message, setMessage] = useState("");
    const user = getStoredUser();
    const today = getLocalDate();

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
                setMessage(data.error || "Failed to fetch dashboard tasks");
                return;
            }

            setTasks(data.tasks || []);
        } catch (error) {
            console.error(error);
            setMessage("Network error. Try again.");
        } finally {
            setLoading(false);
        }
    }, [navigate]);

    useEffect(() => {
        // eslint-disable-next-line react-hooks/set-state-in-effect
        fetchTasks();
    }, [fetchTasks]);

    const stats = useMemo(() => {
        const completed = tasks.filter((task) => task.status === "completed").length;
        const pending = tasks.filter((task) => task.status !== "completed").length;
        const overdue = tasks.filter(
            (task) => task.due_date && task.due_date < today && task.status !== "completed"
        ).length;

        return [
            { label: "Total Tasks", value: tasks.length, tone: "total" },
            { label: "Completed", value: completed, tone: "completed" },
            { label: "Pending", value: pending, tone: "pending" },
            { label: "Overdue", value: overdue, tone: "overdue" },
        ];
    }, [tasks, today]);

    const todaysTasks = useMemo(
        () => tasks.filter((task) => task.due_date === today),
        [tasks, today]
    );

    const displayName = user.username || user.name || user.email || "User";

    return (
        <AppLayout
            eyebrow="Welcome back"
            title={displayName}
            action={<Link to="/addTask" className="button primary-button">Add Task</Link>}
        >
            {message && <div className="notice error">{message}</div>}

            <section className="stats-grid">
                {stats.map((item) => (
                    <article className={`stat-card ${item.tone}`} key={item.label}>
                        <span>{item.label}</span>
                        <strong>{loading ? "..." : item.value}</strong>
                    </article>
                ))}
            </section>

            <section className="panel">
                <div className="section-heading">
                    <div>
                        <p>Due today</p>
                        <h2>Today's Tasks</h2>
                    </div>
                    <Link to="/showTask">View all</Link>
                </div>

                {loading ? (
                    <p className="empty-state">Loading today's tasks...</p>
                ) : todaysTasks.length === 0 ? (
                    <p className="empty-state">No tasks due today.</p>
                ) : (
                    <div className="task-list compact">
                        {todaysTasks.map((task) => (
                            <article className="task-row" key={task.id}>
                                <div>
                                    <h3>{task.title}</h3>
                                    <p>{task.description || "No description added."}</p>
                                </div>
                                <span className={`pill ${task.status}`}>
                                    {task.status}
                                </span>
                            </article>
                        ))}
                    </div>
                )}
            </section>
        </AppLayout>
    );
}

export default Dashboard;
