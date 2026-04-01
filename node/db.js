const mysql = require("mysql2");

// 创建数据库连接池
const pool = mysql.createPool({
  host: "121.41.202.254",
  port: 3306,
  user: "bill_keeper",
  password: "abc123",
  database: "bill_keeper",
  connectionLimit: 10,
  waitForConnections: true,
  queueLimit: 0,
});


// 2. 导出 Promise 版连接池（关键！）
const promisePool = pool.promise();

// 测试连接
async function testConnection() {
  try {
    const [rows] = await promisePool.execute("SELECT 1");
    console.log("数据库连接成功！");
  } catch (err) {
    console.error("数据库连接失败：", err.message);
  }
}

testConnection();

module.exports = promisePool; // 导出 Promise 连接池
