<template>
  <div
    class="bill-container"
    style="max-width: 1200px; margin: 0 auto; padding: 20px"
  >
    <!-- 页面标题 -->
    <h2 style="text-align: center; margin-bottom: 20px">个人记账本</h2>

    <!-- 统计卡片 -->
    <el-row :gutter="20" style="margin-bottom: 20px">
      <el-col :span="8">
        <el-card style="text-align: center; color: #67c23a">
          <div>总收入</div>
          <div style="font-size: 20px; font-weight: bold">
            ¥{{ totalIncome }}
          </div>
        </el-card>
      </el-col>
      <el-col :span="8">
        <el-card style="text-align: center; color: #f56c6c">
          <div>总支出</div>
          <div style="font-size: 20px; font-weight: bold">
            ¥{{ totalExpense }}
          </div>
        </el-card>
      </el-col>
      <el-col :span="8">
        <el-card style="text-align: center; color: #409eff">
          <div>结余</div>
          <div style="font-size: 20px; font-weight: bold">
            ¥{{ totalBalance }}
          </div>
        </el-card>
      </el-col>
    </el-row>

    <!-- 记账表单 -->
    <el-card style="margin-bottom: 20px">
      <template #header>
        <span>添加记账</span>
      </template>

      <el-form
        ref="formRef"
        :model="billForm"
        :rules="formRules"
        label-width="80px"
        inline
      >
        <!-- 类型：收入/支出 -->
        <el-form-item label="类型" prop="type">
          <el-radio-group v-model="billForm.type">
            <el-radio label="expense">支出</el-radio>
            <el-radio label="income">收入</el-radio>
          </el-radio-group>
        </el-form-item>

        <!-- 金额 -->
        <el-form-item label="金额" prop="amount">
          <el-input-number
            v-model="billForm.amount"
            :min="0.01"
            :step="0.01"
            precision="2"
            placeholder="请输入金额"
            style="width: 160px"
          />
        </el-form-item>

        <!-- 分类 -->
        <el-form-item label="分类" prop="category">
          <el-select
            v-model="billForm.category"
            placeholder="请选择分类"
            style="width: 160px"
          >
            <el-option
              v-for="item in categoryList"
              :key="item.value"
              :label="item.label"
              :value="item.value"
            />
          </el-select>
        </el-form-item>

        <!-- 日期 -->
        <el-form-item label="日期" prop="date">
          <el-date-picker
            v-model="billForm.createTime"
            type="date"
            placeholder="选择日期"
            value-format="YYYY-MM-DD"
            style="width: 160px"
          />
        </el-form-item>

        <!-- 备注 -->
        <el-form-item label="备注" prop="remark">
          <el-input
            v-model="billForm.remark"
            placeholder="备注信息"
            style="width: 200px"
          />
        </el-form-item>

        <!-- 按钮 -->
        <el-form-item>
          <el-button type="primary" @click="submitBill">
            {{ isEdit ? "修改" : "保存" }}
          </el-button>
          <el-button v-if="isEdit" @click="resetForm">取消</el-button>
        </el-form-item>
      </el-form>
    </el-card>

    <!-- 账单列表 -->
    <el-card class="table-class">
      <template #header>
        <span>账单列表</span>
      </template>
      <div>
        <el-table
          :data="billList"
          border
          style="width: 100%"
          empty-text="暂无账单数据"
        >
          <el-table-column label="日期" prop="create_time" />
          <el-table-column label="类型">
            <template #default="scope">
              <el-tag
                :type="scope.row.type === 'income' ? 'success' : 'danger'"
              >
                {{ scope.row.type === "income" ? "收入" : "支出" }}
              </el-tag>
            </template>
          </el-table-column>
          <el-table-column label="分类" prop="category" />
          <el-table-column label="金额" prop="amount">
            <template #default="scope">
              <span
                :style="{
                  color: scope.row.type === 'income' ? '#67C23A' : '#F56C6C',
                }"
              >
                ¥{{ scope.row.amount }}
              </span>
            </template>
          </el-table-column>
          <el-table-column label="备注" prop="remark" />
          <el-table-column label="操作" width="150">
            <template #default="scope">
              <el-button
                type="primary"
                link
                icon="el-icon-edit"
                @click="handleEdit(scope.row)"
              >
                编辑
              </el-button>
              <el-button
                type="danger"
                link
                icon="el-icon-delete"
                @click="handleDelete(scope.row.id)"
              >
                删除
              </el-button>
            </template>
          </el-table-column>
        </el-table>
      </div>
      <div>
        <!-- 分页 -->
        <el-pagination
          v-model:current-page="pageInfo.page"
          v-model:page-size="pageInfo.pageSize"
          :total="pageInfo.total"
          layout="total, prev, pager, next, jumper"
          style="margin-top: 20px; text-align: right"
          @size-change="getBillList"
          @current-change="getBillList"
        />
      </div>
    </el-card>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted, computed } from "vue";
import { ElMessage, ElMessageBox } from "element-plus";
import {
  billAddApi,
  billEditApi,
  billListApi,
  billDeleteApi,
} from "../api/bill";

// 表单引用
const formRef = ref(null);

// 记账表单数据
const billForm = reactive({
  type: "expense", // 默认支出
  amount: "",
  category: "",
  createTime: new Date().toISOString().split("T")[0], // 默认今天
  remark: "",
});

// 表单校验规则
const formRules = {
  type: [{ required: true, message: "请选择类型", trigger: "change" }],
  amount: [{ required: true, message: "请输入金额", trigger: "blur" }],
  category: [{ required: true, message: "请选择分类", trigger: "change" }],
  createTime: [{ required: true, message: "请选择日期", trigger: "change" }],
};

// 分类列表（可根据后端修改）
const categoryList = ref([
  { label: "餐饮", value: "餐饮" },
  { label: "交通", value: "交通" },
  { label: "购物", value: "购物" },
  { label: "娱乐", value: "娱乐" },
  { label: "工资", value: "工资" },
  { label: "奖金", value: "奖金" },
  { label: "其他收入", value: "其他收入" },
  { label: "其他支出", value: "其他支出" },
]);

// 编辑状态
const isEdit = ref(false);
const editId = ref(null);

// 账单列表 & 分页
const billList = ref([]);
const pageInfo = reactive({
  page: 1,
  pageSize: 10,
  total: 0,
});

// ============== 接口请求（对接后端）==============
// 获取账单列表
const getBillList = async () => {
  try {
    const res = await billListApi({
      page: pageInfo.page,
      pageSize: pageInfo.pageSize,
    });
    billList.value = res.data.list || res.data;
    pageInfo.total = res.data.total || 0;
  } catch (err) {
    ElMessage.error("获取账单失败：" + err.message);
  }
};

// 提交记账（新增/编辑）
const submitBill = async () => {
  await formRef.value.validate();
  try {
    if (isEdit.value) {
      // 编辑
      await billEditApi(billForm);
      ElMessage.success("修改成功");
    } else {
      // 新增
      await billAddApi(billForm);
      ElMessage.success("记账成功");
    }
    resetForm();
    getBillList(); // 刷新列表
  } catch (err) {
    ElMessage.error("操作失败：" + err.message);
  }
};

// 删除账单
const handleDelete = async (id) => {
  await ElMessageBox.confirm("确定删除该账单？", "提示", { type: "warning" });
  try {
    await billDeleteApi(id);
    ElMessage.success("删除成功");
    getBillList();
  } catch (err) {
    ElMessage.error("删除失败：" + err.message);
  }
};

// 编辑账单
const handleEdit = (row) => {
  isEdit.value = true;
  editId.value = row.id;
  Object.assign(billForm, row);
};

// 重置表单
const resetForm = () => {
  formRef.value.resetFields();
  isEdit.value = false;
  editId.value = null;
  billForm.type = "expense";
  billForm.createTime = new Date().toISOString().split("T")[0];
};

// ============== 统计计算 ==============
const totalIncome = computed(() => {
  return billList.value
    .filter((item) => item.type === "income")
    .reduce((sum, item) => sum + Number(item.amount), 0)
    .toFixed(2);
});

const totalExpense = computed(() => {
  return billList.value
    .filter((item) => item.type === "expense")
    .reduce((sum, item) => sum + Number(item.amount), 0)
    .toFixed(2);
});

const totalBalance = computed(() => {
  return (totalIncome.value - totalExpense.value).toFixed(2);
});

// 页面加载获取列表
onMounted(() => {
  getBillList();
});
</script>
<style scoped>
.bill-container {
  display: flex;
  flex-direction: column;
  height: 100%;
}
.table-class {
  flex: 1;
  padding-bottom: 20px;
  display: flex;
  flex-direction: column;
}
</style>
