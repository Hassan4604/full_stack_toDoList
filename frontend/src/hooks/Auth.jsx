import { useState } from "react";

 function Auth({ mode = "login", onSubmit }) {
  const isRegister = mode === "register";

  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (isRegister && formData.password !== formData.confirmPassword) {
      alert("Passwords do not match");
      return;
    }

    onSubmit(formData);
  };

  return (
    <div>
      <h1>{isRegister ? "Create Account" : "Welcome Back"}</h1>

      <form onSubmit={handleSubmit}>
        {isRegister && (
          <div>
            <label>Username</label>
            <input
              type="text"
              name="username"
              value={formData.username}
              onChange={handleChange}
              required
            />
          </div>
        )}

        <div>
          <label>Email</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
          />
        </div>

        <div>
          <label>Password</label>
          <input
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            required
          />
        </div>

        {isRegister && (
          <div>
            <label>Confirm Password</label>
            <input
              type="password"
              name="confirmPassword"
              value={formData.confirmPassword}
              onChange={handleChange}
              required
            />
          </div>
        )}

        <button type="submit">
          {isRegister ? "Register" : "Login"}
        </button>
      </form>

      <p>
        {isRegister
          ? "Already have an account? Login"
          : "Don’t have an account? Register"}
      </p>
    </div>
  );
}

export default Auth;