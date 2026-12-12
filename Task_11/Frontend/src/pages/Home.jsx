
import { Link } from "react-router-dom";

function Home() {

    return (

        <div className="home-container">

            <div className="hero-content">

                <h1>
                    Welcome to AgriStore 🌿
                </h1>

                <p>
                    A Smart Agricultural Goods
                    Restorage Management System.
                    Manage your agricultural products,
                    monitor stock and organize storage
                    in one place.
                </p>

                <Link
                    to="/goods"
                    className="primary-btn"
                >
                    Explore Goods
                </Link>

            </div>

        </div>
    );
}

export default Home;
