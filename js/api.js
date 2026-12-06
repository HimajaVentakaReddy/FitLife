
const API_BASE_URL = "https://fitlife-1-znar.onrender.com";

async function apiRequest(endpoint, method = "GET", data = null) {
    const options = {
        method: method,
        headers: {
            "Content-Type": "application/json"
        }
    };

    if (data) {
        options.body = JSON.stringify(data);
    }

    const response = await fetch(API_BASE_URL + endpoint, options);

    if (!response.ok) {
        throw new Error("API Error: " + response.status);
    }

    if (response.status === 204) return null;

    return response.json();
}
