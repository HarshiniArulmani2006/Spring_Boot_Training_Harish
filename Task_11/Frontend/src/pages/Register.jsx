
import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { registerUser } from "../api";

function Register() {

    const navigate = useNavigate();

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(false);

    async function handleRegister(e) {

        e.preventDefault();

        setLoading(true);
        setMessage("");

        try {

            const result = await registerUser({
                name: name,
                email: email,
                password: password
            });

            setMessage(result.message);

            navigate("/login");

        } catch (error) {

            console.error(error);
            setMessage("Registration failed. Email may already exist.");

        } finally {

            setLoading(false);
        }
    }

    return (
        <div className="form-container">

            <h2>Staff Registration</h2>

            <form onSubmit={handleRegister}>

                <input
                    type="text"
                    placeholder="Enter Name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                />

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
                    {loading ? "Registering..." : "Register"}
                </button>

            </form>

            <p>{message}</p>

            <p>
                Already registered?
                <Link to="/login"> Login</Link>
            </p>

        </div>
    );
}

export default Register;
