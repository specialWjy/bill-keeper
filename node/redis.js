const Redis = require('ioredis')
const redis = new Redis() // 默认连接本地 6379，不用改配置

module.exports = redis