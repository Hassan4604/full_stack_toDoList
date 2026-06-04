import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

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
        <div>
            <h2>Login</h2>

            {message && <p>{message}</p>}

            <form onSubmit={handleLogin}>
                <input
                    type="email"
                    name="email"
                    placeholder="Email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                />

                <input
                    type="password"
                    name="password"
                    placeholder="Password"
                    value={formData.password}
                    onChange={handleChange}
                    required
                />

                <button type="submit" disabled={loading}>
                    {loading ? "Logging in..." : "Login"}
                </button>
            </form>
        </div>
    );
};

export default Login;