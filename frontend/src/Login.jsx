import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {
  const [input, setInput] = useState({
    email: "",
    password: "",
  });

  const navigate = useNavigate();

  function handle(e) {
    setInput({
      ...input,
      [e.target.name]: e.target.value,
    });
  }

  async function handleLogin(e) {
    e.preventDefault();

    try {
      const response = await fetch("http://localhost:3000/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(input),
      });

      const data = await response.json();

      console.log(data);

      if (!response.ok) {
        alert(data.message || "Login failed");
        return;
      }

      
      localStorage.setItem("token", data.token);

      alert("Login successful!");

    
      navigate("/home");

    } catch (error) {
      console.log(error);
      alert("Backend se connection nahi tekh raha");
    }
  }

  return (
    <div>
      <form onSubmit={handleLogin}>

        <h2>Login</h2>

        <input
          type="email"
          name="email"
          placeholder="Enter email"
          value={input.email}
          onChange={handle}
        />

        <input
          type="password"
          name="password"
          placeholder="Enter password"
          value={input.password}
          onChange={handle}
        />

        <button type="submit">
          Login
        </button>

      </form>
    </div>
  );
}

export default Login;
