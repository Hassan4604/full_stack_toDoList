import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

const Login = () => {
    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        email: "",
        password: ""
    });

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleLogin = async (e) => {
        e.preventDefault();

        setLoading(true);
        setMessage("");

        try {
            const response = await fetch("http://localhost/toDoList/backend/apis/authApi.php", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    action: "login",
                    ...formData
                }),
            });

            const data = await response.json();

            if (!response.ok || !data.success) {
                setMessage(data.error || "Login failed");
                return;
            }

            // Store token
            localStorage.setItem("token", data.token);

            // Optional: store user info
            localStorage.setItem(
                "user",
                JSON.stringify(data.user)
            );
            
            setMessage(data.message || "Login successful");
            navigate("/dashboard");

        } catch (error) {
            console.error(error);
            setMessage("Network error. Try again.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="auth-page">
            <section className="auth-card">
                <div className="auth-heading">
                    <span>ToDoList</span>
                    <h1>Sign in</h1>
                    <p>Use your account to get back to your task list.</p>
                </div>

                {message && <p className="notice error">{message}</p>}

                <form className="form-stack" onSubmit={handleLogin}>
                    <label>
                        Email
                        <input
                            type="email"
                            name="email"
                            placeholder="you@example.com"
                            value={formData.email}
                            onChange={handleChange}
                            required
                        />
                    </label>

                    <label>
                        Password
                        <input
                            type="password"
                            name="password"
                            placeholder="Your password"
                            value={formData.password}
                            onChange={handleChange}
                            required
                        />
                    </label>

                    <button className="button primary-button full-width" type="submit" disabled={loading}>
                        {loading ? "Logging in..." : "Login"}
                    </button>
                </form>

                <p className="auth-link">
                    New here? <Link to="/register">Create an account</Link>
                </p>
            </section>
        </div>
    );
};

export default Login;
