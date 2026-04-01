const Response = require("../utils/response");
const pool = require("../db");

class LoginController {
  static async createUser(req, res) {
    const { username, password } = req.body;
    if (!username || !password) {
      return res.status(400).json(Response.error("请提供用户名和密码", 400));
    }
    try {
      const sql = `INSERT INTO users (username, password) VALUES (?, ?)`;
      await pool.execute(sql, [username, password]);
      res.status(200).json(Response.success(null, "注册成功！"));
    } catch (err) {
      return res.status(500).json(Response.error(err.message, 500));
    }
  }
  static async login(req, res) {
    const { username, password } = req.body;
    if (!username || !password) {
      return res.status(400).json(Response.error("请提供用户名和密码", 400));
    }
    try {
      const sql = "SELECT * FROM users WHERE username = ? AND password = ? ";
      const [rows] = await pool.execute(sql, [username, password]);
      if (rows.length === 0) {
        return res.status(404).json(Response.error("账号密码错误", 404));
      }
      res.status(200).json(Response.success(null, "登录成功"));
    } catch (err) {
      res.status(500).json(Response.error("服务器错误" + err.message, 500));
    }
  }
  static async searchUsers(req, res) {
    // ✅ 核心修改：从 req.body 拿POST请求体的参数
    const { page = 1, pageSize = 10, username } = req.body;
    const offset = (page - 1) * pageSize;

    try {
      let baseSql = "FROM users";
      const params = [];
      const conditions = [];
      // 用户名条件
      if (username !== undefined && username !== null && String(username).trim() !== "") {
        conditions.push("username LIKE ?");
        params.push(`%${String(username).trim()}%`);
      }
      // 拼接WHERE
      if (conditions.length > 0) {
        baseSql += " WHERE " + conditions[0];
      }
      // 查询总数
      const countSql = "SELECT COUNT(*) AS total " + baseSql;
      const [countResult] = await pool.execute(countSql, params);
      const total = countResult[0].total;
      // 计算总页数
      const totalPages = Math.ceil(total / Number(pageSize));
      // 查询分页数据
      const dataSql = "SELECT * " + baseSql + " ORDER BY id DESC LIMIT ?, ?";
      const dataParams = [...params, offset, Number(pageSize)];
      const [rows] = await pool.execute(dataSql, dataParams);
      res.json(
        Response.success({
          list: rows,
          total: total,
          totalPages: totalPages,
          page: Number(page),
          pageSize: Number(pageSize),
        }),
      );
    } catch (err) {
      console.error("【查询错误】:", err);
      res.status(500).json(Response.error("查询失败：" + err.message, 500));
    }
  }
}

module.exports = LoginController;
