import axios from "axios";
import { ElMessage } from "element-plus";

const request = axios.create({
  baseURL: "/api", // 👈 固定写这个
  timeout: 10000,
});

console.log(request)
request.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.token = token;
  }
  return config;
});

request.interceptors.response.use(
  (response) => response.data,
  (err) => {
    console.log(err.response)
    ElMessage.error(err.response?.data?.msg || "请求失败");
    return Promise.reject(err);
  },
);

export default request;
