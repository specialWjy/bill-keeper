import request from "../utils/request";

// 登录
export const loginApi = (data) => {
  return request.post("/bills/login", data);
};

// 注册
export const registerApi = (data) => {
  return request.post("/bills/user", data);
};
