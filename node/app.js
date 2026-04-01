const express = require("express");
const app = express();
const port = 3030;
const billRoutes = require("./routes/billsRoutes.js");
const Response = require("./utils/response.js");

// 修复：完整的跨域中间件，处理 OPTIONS 预检请求
app.use((req, res, next) => {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader(
    "Access-Control-Allow-Methods",
    "GET, POST, PUT, DELETE, OPTIONS",
  );
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");

  // 关键：直接响应 OPTIONS 预检请求，200 状态码
  if (req.method === "OPTIONS") {
    return res.sendStatus(200);
  }
  next();
});

app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json(Response.error(err.message, 500));
})

app.use(express.json());
app.use("/api/bills", billRoutes);

// 启动服务
app.listen(port, "0.0.0.0", () => {
  console.log(`服务已启动: http://0.0.0.0:${port}`);
});
