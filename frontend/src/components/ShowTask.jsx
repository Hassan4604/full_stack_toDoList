import React, { useState, useEffect } from "react";

const ShowTask = () => {
    const [tasks, setTasks] = useState([]);

    const token = localStorage.getItem("token");

    useEffect(() => {
        const fetchTasks = async () => {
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
                    console.error(
                        "Failed to fetch tasks:",
                        data.error || "Unknown error"
                    );
                    return;
                }

                setTasks(data.tasks);
            } catch (error) {
                console.error("Error fetching tasks:", error);
            }
        };

        fetchTasks();
    }, [token]);

    return (
        <div>
            {tasks.map((task) => (
                <div key={task.id}>{task.title}</div>
            ))}
        </div>
    );
};

export default ShowTask;