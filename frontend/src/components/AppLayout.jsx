import React from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";

const AppLayout = ({ children, eyebrow, title, action }) => {
    const navigate = useNavigate();

    const handleLogout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        navigate("/login", { replace: true });
    };

    return (
        <div className="app-shell">
            <aside className="sidebar">
                <div className="sidebar-brand">
                    <Link to="/dashboard">ToDoList</Link>
                    <span>Personal tasks</span>
                </div>

                <nav className="sidebar-nav">
                    <NavLink to="/dashboard">Dashboard</NavLink>
                    <NavLink to="/addTask">Add Task</NavLink>
                    <NavLink to="/showTask">Show Tasks</NavLink>
                </nav>

                <button type="button" className="logout-button" onClick={handleLogout}>
                    Logout
                </button>
            </aside>

            <main className="page-main">
                <header className="page-header">
                    <div>
                        {eyebrow && <p>{eyebrow}</p>}
                        <h1>{title}</h1>
                    </div>
                    {action}
                </header>

                {children}
            </main>
        </div>
    );
};

export default AppLayout;
