
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { getAllGoods, deleteGoods } from "../api";

function Goods() {

    const [goods, setGoods] = useState([]);
    const [search, setSearch] = useState("");
    const [loading, setLoading] = useState(true);
    const [message, setMessage] = useState("");

    // Fetch existing goods from database
    async function loadGoods() {

        try {
            setLoading(true);

            const data = await getAllGoods();

            setGoods(data);

        } catch (error) {
            console.error("Error fetching goods:", error);
            setMessage("Unable to load goods. Please try again.");

        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        loadGoods();
    }, []);

    // Delete selected goods
    async function handleDelete(id) {

        const confirmDelete = window.confirm(
            "Are you sure you want to delete this goods?"
        );

        if (!confirmDelete) {
            return;
        }

        try {
            await deleteGoods(id);

            setMessage("Goods deleted successfully!");

            loadGoods();

        } catch (error) {
            console.error("Error deleting goods:", error);
            setMessage("Unable to delete goods.");
        }
    }

    // Search goods
    // const filteredGoods = goods.filter((item) =>
    //     item.goodsName.toLowerCase().includes(search.toLowerCase()) ||
    //     item.category.toLowerCase().includes(search.toLowerCase())
    // );

const filteredGoods = goods.filter((item) =>
    String(item.goodsName || "").toLowerCase().includes(search.toLowerCase()) ||
    String(item.category || "").toLowerCase().includes(search.toLowerCase())
);


    // Dashboard calculations
    const totalQuantity = goods.reduce(
        (total, item) => total + Number(item.quantity || 0),
        0
    );

    const totalCategories = new Set(
        goods.map((item) => item.category)
    ).size;

    return (

        <div className="dashboard-container">

            <div className="dashboard-header">

                <div>
                    <h1>Agri Goods Dashboard 🌿</h1>
                    <p>Manage your agricultural inventory</p>
                </div>

                <Link to="/add-goods" className="primary-btn">
                    + Add New Goods
                </Link>

            </div>

            {message && <p>{message}</p>}

            {/* Dashboard Statistics */}
            <div className="stats-container">

                <div className="stat-card">
                    <h3>Total Goods</h3>
                    <h2>{goods.length}</h2>
                </div>

                <div className="stat-card">
                    <h3>Total Quantity</h3>
                    <h2>{totalQuantity}</h2>
                </div>

                <div className="stat-card">
                    <h3>Total Categories</h3>
                    <h2>{totalCategories}</h2>
                </div>

            </div>

            {/* Existing Goods Table */}
            <div className="goods-container">

                <div className="goods-header">

                    <h2>Available Goods</h2>

                    <input
                        type="text"
                        placeholder="Search goods..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />

                </div>

                {loading ? (

                    <p>Loading goods...</p>

                ) : (

                    <div className="table-responsive">

                        <table>

                            <thead>
                                <tr>
                                    <th>ID</th>
                                    <th>Goods Name</th>
                                    <th>Category</th>
                                    <th>Quantity</th>
                                    <th>Price (₹)</th>
                                    <th>Location</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>

                            <tbody>

                                {filteredGoods.length > 0 ? (

                                    filteredGoods.map((item) => (

                                        <tr key={item.id}>

                                            <td>{item.id}</td>
                                            <td>{item.goodsName}</td>
                                            <td>{item.category}</td>
                                            <td>{item.quantity} {item.unit}</td>
                                            <td>₹{item.price}</td>
                                            <td>{item.location}</td>

                                            <td>
                                                <button
                                                    className="delete-btn"
                                                    onClick={() =>
                                                        handleDelete(item.id)
                                                    }
                                                >
                                                    Delete
                                                </button>
                                            </td>

                                        </tr>

                                    ))

                                ) : (

                                    <tr>
                                        <td colSpan="7">
                                            No goods found
                                        </td>
                                    </tr>

                                )}

                            </tbody>

                        </table>

                    </div>

                )}

            </div>

        </div>
    );
}

export default Goods;
