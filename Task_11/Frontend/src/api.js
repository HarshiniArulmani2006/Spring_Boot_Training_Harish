
const API_URL = "/api";

async function apiRequest(endpoint, method = "GET", data = null) {

    const token = localStorage.getItem("token");

    const headers = {
        "Content-Type": "application/json"
    };

    // Send JWT only for protected APIs
    if (token && !endpoint.startsWith("/auth/")) {
        headers["Authorization"] = "Bearer " + token;
    }

    const options = {
        method: method,
        headers: headers
    };

    if (data !== null) {
        options.body = JSON.stringify(data);
    }

    const response = await fetch(API_URL + endpoint, options);

    if (!response.ok) {
        const error = await response.text();
        throw new Error(error || "API request failed");
    }

    if (response.status === 204) {
        return null;
    }

    return response.json();
}

export const registerUser = (data) =>
    apiRequest("/auth/register", "POST", data);

export const loginUser = (data) =>
    apiRequest("/auth/login", "POST", data);

export const getAllGoods = () =>
    apiRequest("/goods");

export const getGoodsById = (id) =>
    apiRequest("/goods/" + id);

export const addGoods = (data) =>
    apiRequest("/goods", "POST", data);

export const updateGoods = (id, data) =>
    apiRequest("/goods/" + id, "PUT", data);

export const deleteGoods = (id) =>
    apiRequest("/goods/" + id, "DELETE");
