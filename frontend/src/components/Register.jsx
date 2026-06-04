import React, { useState } from 'react';

const Register = () => {
    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(false);

    const [formData, setFormData] = useState({
        username: "",
        email: "",
        password: ""
    });

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleRegister = async (e) => {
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
                    action: "register",
                    ...formData
                }),
            });

            const text = await response.text();
console.log("RAW RESPONSE:", text);

            const data = JSON.parse(text);

            if (!response.ok || !data.success) {
                setMessage(data.error || "Registration failed");
                return;
            }

            setMessage(data.message || "Registration successful");

            setFormData({
                username: "",
                email: "",
                password: ""
            });

        } catch (error) {
            setMessage("Network error. Try again.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div>
            <h2>Register</h2>

            {message && <p>{message}</p>}

            <form onSubmit={handleRegister}>
                <input
                    type="text"
                    name="username"
                    placeholder="Username"
                    value={formData.username}
                    onChange={handleChange}
                    required
                />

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
                    {loading ? "Registering..." : "Register"}
                </button>
            </form>
        </div>
    );
};

export default Register;