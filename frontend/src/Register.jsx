import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function Register() {
  const [input, setInput] = useState({
    email: "",
    password: "",
    userName: "",
  });

  const navigate = useNavigate();

  function handle(e) {
    setInput({
      ...input,
      [e.target.name]: e.target.value,
    });
  }

  async function handleBtn(e) {
    e.preventDefault();

    try {
      const response = await fetch("http://localhost:3000/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(input),
      });

      const data = await response.json();

      console.log(data);

      if (!response.ok) {
        alert(data.message || data.masssage || "Registration failed");
        return;
      }

      alert("Registration successful!");

      
      navigate("/login");

      setInput({
        email: "",
        password: "",
        userName: "",
      });

    } catch (error) {
      console.log(error);
      alert("Backend se connection nahi ho raha");
    }
  }

  return (
    <div>
      <form onSubmit={handleBtn}>
        <h2>Register</h2>

        <input
          type="email"
          name="email"
          placeholder="Enter your email"
          onChange={handle}
          value={input.email}
        />

        <input
          type="password"
          name="password"
          placeholder="Enter your password"
          onChange={handle}
          value={input.password}
        />

        <input
          type="text"
          name="userName"
          placeholder="Enter username"
          onChange={handle}
          value={input.userName}
        />

        <button type="submit">Register</button>
      </form>
    </div>
  );
}

export default Register;
