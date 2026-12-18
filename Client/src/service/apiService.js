import axios from "axios";

const API = axios.create({
    baseURL: "http://localhost:5000"
});

// users APIs
export const getUsers = () => API.get("/users");

export const loginUser = (user) =>
    API.post("/login", user);

export const addUser = (user) =>
    API.post("/users", user);

export const updateUser = (id, user) =>
    API.put(`/users/${id}`, user);

export const deleteUser = (id) =>
    API.delete(`/users/${id}`);

// session APIs
export const getSessions = () => API.get("/sessions");

export const addSession = (session) =>
    API.post("/sessions", session);

export const updateSession = (id, session) =>
    API.put(`/sessions/${id}`, session);

export const deleteSession= (id) =>
    API.delete(`/sessions/${id}`);

export const completeSession = (id) =>
    API.patch(`/sessions/${id}`);


export default API;