import axios from "axios";

const api = axios.create({
 baseURL: "https://travelbackend-77qi.onrender.com"
});

export default api;