import React from 'react';
import {Link} from "react-router-dom";

const Dashboard = () => {
    return (
        <>
        <div>
            <h1>Dashboard</h1>
            <p>Welcome to your dashboard!</p>
            <Link to="/addTask">Go to Add Task</Link>
            <Link to="/showTask">My Tasks</Link>
        </div>
        </>
    );
}

export default Dashboard;