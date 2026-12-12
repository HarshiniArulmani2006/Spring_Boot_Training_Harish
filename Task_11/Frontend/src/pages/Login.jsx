import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { loginUser } from "../api";

function Login() {

    const navigate = useNavigate();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(false);

    async function handleLogin(e) {

        e.preventDefault();

        setLoading(true);
        setMessage("");

        try {

            const result = await loginUser({
                email: email,
                password: password
            });

            // Check whether JWT token is received
            if (!result.token) {
                throw new Error("JWT token not received");
            }

            // Store JWT token in browser
            localStorage.setItem("token", result.token);

            // Store logged-in user's email
            localStorage.setItem("email", result.email);

            // Navigate to Goods Dashboard
            navigate("/goods");

        } catch (error) {

            console.error("Login Error:", error);
            setMessage("Invalid email or password");

        } finally {

            setLoading(false);

        }
    }

    return (

        <div className="form-container">

            <h2>Admin Login</h2>

            <form onSubmit={handleLogin}>

                <input
                    type="email"
                    placeholder="Enter Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                />

                <input
                    type="password"
                    placeholder="Enter Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                />

                <button
                    type="submit"
                    className="primary-btn"
                    disabled={loading}
                >
                    {loading ? "Logging in..." : "Login"}
                </button>

            </form>

            {message && <p>{message}</p>}

            <p>
                Don't have an account?
                <Link to="/register"> Register</Link>
            </p>

        </div>
    );
}

export default Login;