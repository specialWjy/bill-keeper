const express = require("express");
const router = express.Router();
const BillController = require("../controllers/billController");
const LoginController = require("../controllers/loginController");

// 创建账单
router.post("/add", BillController.createBill);
router.post("/edit", BillController.editBill);
router.post("/delete/:id", BillController.deleteBill)
router.post("/search", BillController.getBill);
router.post("/user", LoginController.createUser);
router.post("/login", LoginController.login);
router.post("/user/search", LoginController.searchUsers);

module.exports = router;
