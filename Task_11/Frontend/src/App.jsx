
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import ProtectedRoute from "./components/ProtectedRoute";

import Home from "./pages/Home";
import Goods from "./pages/Goods";
import AddGoods from "./pages/AddGoods";
import Login from "./pages/Login";
import Register from "./pages/Register";

import "./App.css";

function App() {

    return (
        <BrowserRouter>

            <Navbar />

            <Routes>

                <Route path="/" element={<Home />} />

                <Route path="/login" element={<Login />} />

                <Route path="/register" element={<Register />} />

                <Route
                    path="/goods"
                    element={
                        <ProtectedRoute>
                            <Goods />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/add-goods"
                    element={
                        <ProtectedRoute>
                            <AddGoods />
                        </ProtectedRoute>
                    }
                />

            </Routes>

        </BrowserRouter>
    );
}

export default App;
