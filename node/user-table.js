// init-table.js
const pool = require("./db.js"); // 导入 Promise 连接池

async function createUserTable() {
  const sql = `
CREATE TABLE IF NOT EXISTS users (
  id INT PRIMARY KEY AUTO_INCREMENT, -- 主键，自增列
  username VARCHAR(255) NOT NULL, -- 用户名，关联用户表的 username
  password VARCHAR(255) NOT NULL, -- 密码，关联用户表的 password
  create_time DATETIME DEFAULT CURRENT_TIMESTAMP
)
`;
  try {
    await pool.execute(sql); // 现在 pool 是 Promise 版，execute 正常生效
    console.log("用户表创建成功！");
  } catch (err) {
    console.error("建表失败：", err.message);
  }
}

createUserTable();
