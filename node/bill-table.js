// init-table.js
const pool = require("./db.js"); // 导入 Promise 连接池

async function createBillTable() {
  const sql = `
CREATE TABLE IF NOT EXISTS bills (
  id INT PRIMARY KEY AUTO_INCREMENT,
  user_id INT NOT NULL, -- 关联用户表的 id
  type TINYINT NOT NULL,    -- 1收入 2支出
  amount DECIMAL(10,2) NOT NULL, -- 金额
  remark VARCHAR(255),     -- 备注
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

createBillTable();
