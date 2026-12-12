
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useState, useEffect } from "react";

function Navbar() {

    const navigate = useNavigate();
    const location = useLocation();

    const [isLoggedIn, setIsLoggedIn] = useState(
        !!localStorage.getItem("token")
    );

    // Check login status whenever the route changes
    useEffect(() => {
        const token = localStorage.getItem("token");
        setIsLoggedIn(!!token);
    }, [location]);

    function handleLogout() {

        localStorage.removeItem("token");
        localStorage.removeItem("email");

        setIsLoggedIn(false);

        navigate("/login");
    }

    return (

        <nav className="navbar">

            <div className="navbar-logo">
                <Link to="/">
                    Agri Goods
                </Link>
            </div>

            <div className="nav-links">

                <Link to="/">
                    Home
                </Link>

                {isLoggedIn ? (

                    <>
                        <Link to="/goods">
                            Goods
                        </Link>

                        <Link to="/add-goods">
                            Add Goods
                        </Link>

                        <button
                            className="logout-btn"
                            onClick={handleLogout}
                        >
                            Logout
                        </button>
                    </>

                ) : (

                    <>
                        <Link to="/register">
                            Register
                        </Link>

                        <Link to="/login">
                            Login
                        </Link>
                    </>

                )}

            </div>

        </nav>
    );
}

export default Navbar;
