import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:8000/api/v1/test", // change if backend URL differs
});

export const registerUser = async (username) => {
  try {
    const res = await API.post("/register/user", { username });
    return res.data;
  } catch (error) {
    return { success: false, message: error.response?.data?.message || "Error" };
  }
};

export const getLeaderboard = async () => {
  const res = await API.get("/leaderboard");
  return res.data;
};

export const getUserData = async (username) => {
  const res = await API.post(`/get/${username}`);
  return res.data;
};

export const updateAllUsers = async () => {
  const res = await API.get("/updateUsers");
  return res.data;
};
