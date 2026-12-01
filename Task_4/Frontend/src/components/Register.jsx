
import { useState } from "react";

function Register() {

  const [user, setUser] = useState({
    name: "",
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

    if (!user.name || !user.email || !user.password) {
      setMessage("Please fill all the fields");
      return;
    }

    if (!/\S+@\S+\.\S+/.test(user.email)) {
      setMessage("Please enter a valid email");
      return;
    }

    setMessage("Registration form submitted successfully!");

    console.log(user);
  }

  return (
    <div className="form-container">

      <h1>Register</h1>

      <form onSubmit={handleSubmit}>

        <input
          type="text"
          name="name"
          placeholder="Enter Name"
          value={user.name}
          onChange={handleChange}
        />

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
          Register
        </button>

      </form>

      {message && <p className="message">{message}</p>}

    </div>
  );
}

export default Register;
