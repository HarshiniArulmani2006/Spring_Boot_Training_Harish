
import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { addGoods } from "../api";

function AddGoods() {

    const navigate = useNavigate();

    const [goodsName, setGoodsName] = useState("");
    const [category, setCategory] = useState("");
    const [quantity, setQuantity] = useState("");
    const [unit, setUnit] = useState("KG");
    const [price, setPrice] = useState("");
    const [location, setLocation] = useState("");

    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(false);

    async function handleSubmit(e) {

        e.preventDefault();

        setLoading(true);
        setMessage("");

        const goodsData = {
            goodsName: goodsName,
            category: category,
            quantity: Number(quantity),
            unit: unit,
            price: Number(price),
            location: location
        };

        try {

            await addGoods(goodsData);

            // After saving, go to existing goods page
            navigate("/goods");

        } catch (error) {

            console.error("Error adding goods:", error);
            setMessage("Unable to add goods. Please try again.");

        } finally {

            setLoading(false);
        }
    }

    return (

        <div className="form-container">

            <h2>Add New Agricultural Goods 🌱</h2>

            <form onSubmit={handleSubmit}>

                <input
                    type="text"
                    placeholder="Enter Goods Name"
                    value={goodsName}
                    onChange={(e) => setGoodsName(e.target.value)}
                    required
                />

                <input
                    type="text"
                    placeholder="Enter Category"
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    required
                />

                <input
                    type="number"
                    placeholder="Enter Quantity"
                    value={quantity}
                    onChange={(e) => setQuantity(e.target.value)}
                    min="1"
                    required
                />

                <select
                    value={unit}
                    onChange={(e) => setUnit(e.target.value)}
                >
                    <option value="KG">KG</option>
                    <option value="TON">TON</option>
                    <option value="LITRE">LITRE</option>
                    <option value="BAG">BAG</option>
                    <option value="PIECE">PIECE</option>
                </select>

                <input
                    type="number"
                    placeholder="Enter Price"
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                    min="0"
                    step="0.01"
                    required
                />

                <input
                    type="text"
                    placeholder="Enter Storage Location"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    required
                />

                <button
                    type="submit"
                    className="primary-btn"
                    disabled={loading}
                >
                    {loading ? "Adding..." : "Add Goods"}
                </button>

            </form>

            {message && <p>{message}</p>}

            <p>
                <Link to="/goods">Back to Explore Goods</Link>
            </p>

        </div>
    );
}

export default AddGoods;
