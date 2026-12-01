
import { useState } from "react";

function Login() {

  const [user, setUser] = useState({
    email: "",
    password: ""
  });

  const [message, setMessage] = useState("");

  function handleChange(e) {
    setUser({
      ...user,
      [e.target.name]: e.target.value
    });
  }

  function handleSubmit(e) {

    e.preventDefault();

    if (!user.email || !user.password) {
      setMessage("Please enter email and password");
      return;
    }

    if (!/\S+@\S+\.\S+/.test(user.email)) {
      setMessage("Please enter a valid email");
      return;
    }

    setMessage("Login form submitted successfully!");

    console.log(user);
  }

  return (
    <div className="form-container">

      <h1>Login</h1>

      <form onSubmit={handleSubmit}>

        <input
          type="email"
          name="email"
          placeholder="Enter Email"
          value={user.email}
          onChange={handleChange}
        />

        <input
          type="password"
          name="password"
          placeholder="Enter Password"
          value={user.password}
          onChange={handleChange}
        />

        <button type="submit">
          Login
        </button>

      </form>

      {message && <p className="message">{message}</p>}

    </div>
  );
}

export default Login;
