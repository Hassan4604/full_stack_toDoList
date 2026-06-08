import React, { useState } from 'react';
import AppLayout from "./AppLayout";

const AddTask = () => {
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState("");

    const [formData, setFormData] = useState({
        title: "",
        description: "",
        status: "pending",
        category: "",
        priority: "",
        due_date: ""
    });

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        setLoading(true);
        setMessage("");

        const token = localStorage.getItem("token");

        if (!token) {
            setMessage("You must be logged in.");
            setLoading(false);
            return;
        }

        try {
            const response = await fetch(
                "http://localhost/toDoList/backend/apis/taskApi.php",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        action: "create",
                        session_token: token,
                        ...formData
                    })
                }
            );

            // SAFE RESPONSE HANDLING (IMPORTANT FIX)
            const text = await response.text();
            let data;

            try {
                data = JSON.parse(text);
            } catch {
                console.error("Invalid JSON from backend:", text);
                setMessage("Server error. Invalid response from backend.");
                return;
            }

            if (!response.ok || !data.success) {
                setMessage(data.error || "Failed to create task");
                return;
            }

            setMessage(data.message || "Task created successfully");

            // reset form
            setFormData({
                title: "",
                description: "",
                status: "pending",
                category: "",
                priority: "",
                due_date: ""
            });

        } catch (error) {
            console.error(error);
            setMessage("Network error. Try again.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <AppLayout eyebrow="Tasks" title="Add Task">
            <section className="panel narrow-panel">
                {message && <p className="notice">{message}</p>}

                <form className="form-stack" onSubmit={handleSubmit}>
                    <label>
                        Title
                        <input
                            type="text"
                            name="title"
                            placeholder="Task title"
                            value={formData.title}
                            onChange={handleChange}
                            required
                        />
                    </label>

                    <label>
                        Description
                        <textarea
                            name="description"
                            placeholder="Short note"
                            value={formData.description}
                            onChange={handleChange}
                            rows="5"
                        />
                    </label>

                    <div className="form-grid">
                        <label>
                            Category
                            <input
                                type="text"
                                name="category"
                                placeholder="Work, study, personal"
                                value={formData.category}
                                onChange={handleChange}
                            />
                        </label>

                        <label>
                            Priority
                            <select
                                name="priority"
                                value={formData.priority}
                                onChange={handleChange}
                            >
                                <option value="">Select priority</option>
                                <option value="low">Low</option>
                                <option value="medium">Medium</option>
                                <option value="high">High</option>
                            </select>
                        </label>
                    </div>

                    <label>
                        Due date
                        <input
                            type="date"
                            name="due_date"
                            value={formData.due_date}
                            onChange={handleChange}
                        />
                    </label>

                    <div className="form-actions">
                        <button className="button primary-button" type="submit" disabled={loading}>
                            {loading ? "Creating..." : "Create Task"}
                        </button>
                    </div>
                </form>
            </section>
        </AppLayout>
    );
};

export default AddTask;
