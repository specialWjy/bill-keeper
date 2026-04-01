const Response = require("../utils/response");
const pool = require("../db");

class BillController {
  static async createBill(req, res) {
    const { remark, amount, type, category, createTime } = req.body;
    const userId = req.headers["x-user-id"] || 1; // 测试用，正式环境从Token解析

    if (!amount || !type || !category || !createTime) {
      // 确保 Response 工具类存在，避免卡死
      return res.status(400).json({
        code: 400,
        msg: "请提供备注、金额、类型、分类和时间",
      });
    }

    try {
      // 插入数据
      const sql = `INSERT INTO bills (remark, amount, type, user_id, category, create_time) VALUES (?, ?, ?, ?, ?, ?)`;
      await pool.execute(sql, [
        remark,
        amount,
        type,
        userId,
        category,
        createTime,
      ]);

      return res.status(200).json({
        code: 0,
        msg: "记账成功！",
        data: null,
      });
    } catch (err) {
      console.error("创建账单失败：", err); // 打印错误日志，方便排查
      return res.status(500).json({
        code: 500,
        msg: err.message || "服务器错误",
      });
    }
  }
  static async editBill(req, res) {
    const { amount, type, category, createTime, remark, id } = req.body;
    if (!id) {
      return res.status(400).json({
        code: 400,
        msg: "请提供账单ID",
      });
    }
    try {
      const sql = `UPDATE bills SET amount = ? , type = ? , category = ? , create_time = ? , remark = ? WHERE id = ?`;
      await pool.execute(sql, [amount, type, category, createTime, remark, id]);
      return res.status(200).json(Response.success(null, "修改账单成功！"));
    } catch (err) {
      return res.status(500).json(Response.error(err.message, 500));
    }
  }
  static async deleteBill(req, res) {
    const { id } = req.params;
    if (!id) {
      res.status(401).json(Response.error("请选择需要删除的数据", 401));
    }
    try {
      const sql = `DELETE FROM bills WHERE id = ?`;
      const [rows] = await pool.execute(sql, [id]);
      if (rows.affectedRows.length === 0) {
        return res.status(404).json(Response.error("当前数据已被删除", 400));
      }
      res.status(200).json(Response.success(null, "删除成功！"));
    } catch (err) {
      console.error("SQL错误：", err);
      return res.status(500).json(Response.error(err.message, 500));
    }
  }
  static async getBill(req, res) {
    const { page = 1, pageSize = 10, keywords, amount } = req.body;
    const start = Number((page - 1) * pageSize);

    try {
      // 基础 SQL（正确写法）
      let baseSql = " FROM bills LEFT JOIN users ON bills.user_id = users.id ";
      const params = [];
      const conditions = [];

      // 关键字查询
      if (keywords && String(keywords).trim() !== "") {
        conditions.push(" remark LIKE ? ");
        params.push(`%${String(keywords).trim()}%`);
      }

      // 金额查询（修复了拼写错误 pusy → push）
      if (
        amount !== undefined &&
        amount !== null &&
        String(amount).trim() !== ""
      ) {
        conditions.push(" amount = ? ");
        params.push(amount);
      }

      // 拼接 WHERE 条件（关键修复：前后都加空格）
      if (conditions.length > 0) {
        baseSql += " WHERE " + conditions.join(" AND ");
      }

      // 统计总数
      const totalSql = " SELECT COUNT(*) AS total " + baseSql;
      const [totalResult] = await pool.execute(totalSql, params);

      // 查询分页数据（修复重复 SELECT *）
      const dataSql =
        " SELECT bills.*, users.username " +
        baseSql +
        " ORDER BY bills.id DESC LIMIT ?, ? ";

      const dataParams = [...params, start, Number(pageSize)];
      const [rows] = await pool.execute(dataSql, dataParams);
      // 处理 create_time 格式
      // 正确时间格式化 → 返回 2026-03-30
      const formattedRows = rows.map((item) => {
        if (item.create_time) {
          const date = new Date(item.create_time);
          const year = date.getFullYear();
          const month = String(date.getMonth() + 1).padStart(2, "0");
          const day = String(date.getDate()).padStart(2, "0");
          item.create_time = `${year}-${month}-${day}`;
        }
        return item;
      });
      res
        .status(200)
        .json(
          Response.page(formattedRows, totalResult[0].total, page, pageSize),
        );
    } catch (err) {
      console.error("SQL错误：", err);
      return res.status(500).json(Response.error(err.message, 500));
    }
  }
}

module.exports = BillController;
