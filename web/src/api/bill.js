import request from "../utils/request";

// 获取记账列表
export const billListApi = (data) => {
  return request.post("/bills/search", data);
};

// 新增记账
export const billAddApi = (data) => {
  return request.post("/bills/add", data);
};

// 修改记账
export const billEditApi = (data) => {
  return request.post("/bills/edit", data);
};

// 删除记账
export const billDeleteApi = (data) => {
  return request.post("/bills/delete/" + data);
};
