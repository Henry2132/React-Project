import axios from "axios";

const URL = "http://localhost:5035/v1";
export const api = axios.create({
  baseURL: URL,
  headers: {
    "Content-Type": "application/json",
  },
});
