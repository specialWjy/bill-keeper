import request from '../utils/request'

// 获取用户列表
export const userListApi = () => {
  return request.get('/users')
}

// 新增用户
export const userAddApi = (data) => {
  return request.post('/users', data)
}

// 修改用户
export const userUpdateApi = (id, data) => {
  return request.put(`/users/${id}`, data)
}

// 删除用户
export const userDeleteApi = (id) => {
  return request.delete(`/users/${id}`)
}

// 分页搜索
export const userSearchApi = (data) => {
  return request.post('/bills/user/search', data)
}