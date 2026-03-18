import axios from "axios";

const BASE_URL = "http://localhost:3001";

const api = axios.create({
  baseURL: BASE_URL,
  headers: { "Content-Type": "application/json" },
});

export const authApi = {
  async login(credentials) {
    const { data } = await api.get(`/users?email=${encodeURIComponent(credentials.email)}`);
    if (!data || data.length === 0) throw new Error("No account found with this email");
    const user = data[0];
    if (user.password !== credentials.password) throw new Error("Incorrect password");
    return user;
  },

  async register(userData) {
    const newUser = {
      username: userData.username,
      email: userData.email,
      password: userData.password,
      fullName: userData.fullName,
      avatar:
        userData.avatar ||
        `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(userData.fullName)}&backgroundColor=9a7d5e`,
      createdAt: new Date().toISOString(),
    };
    const { data } = await api.post("/users", newUser);
    return data;
  },

  async getUserById(id) {
    const { data } = await api.get(`/users/${id}`);
    return data;
  },

  async checkUsernameExists(username) {
    const { data } = await api.get(`/users?username=${encodeURIComponent(username)}`);
    return data.length > 0;
  },

  async checkEmailExists(email) {
    const { data } = await api.get(`/users?email=${encodeURIComponent(email)}`);
    return data.length > 0;
  },

  async updateUser(id, updates) {
    const { data } = await api.patch(`/users/${id}`, updates);
    return data;
  },
};
