const jwt = require("jsonwebtoken");

// 秘钥（自己随便写，越复杂越安全）
const SECRET_KEY = "my_very_secret_key_123456";

// 生成 Token
const generateToken = (userInfo) => {
  return jwt.sign(
    {
      id: userInfo.id,
      username: userInfo.username,
    },
    SECRET_KEY,
    { expiresIn: "24h" }, // 24小时过期
  );
};

// 校验 Token
const verifyToken = (token) => {
  try {
    return jwt.verify(token, SECRET_KEY);
  } catch (err) {
    return null;
  }
};

module.exports = {
  generateToken,
  verifyToken,
};
