import axios from "axios";

const API = axios.create({
  baseURL: "https://tina-backend-qtf0.onrender.com",
});

export default API;