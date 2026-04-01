const { verifyToken } = require("../utils/jwt");
const Response = require("../utils/response");

const authMiddleware = (req, res, next) => {
  const token = req.headers.token;
  if (!token) {
    return res.status(401).json(Response.error("请先登录", 401));
  }

  const decoded = verifyToken(token);
  if (!decoded) {
    return res.status(401).json(Response.error("登录已过期，请重新登陆", 401));
  }
  req.user = decoded;
  next();
};

module.exports = authMiddleware;
