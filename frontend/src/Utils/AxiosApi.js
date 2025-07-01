import axios from "axios";

export const api = axios.create({
  baseURL: process.env.REACT_APP_BASE_URL,
  withCredentials: true,
});

export const apiWithoutCredentils = axios.create({
  baseURL: process.env.REACT_APP_BASE_URL,
});
