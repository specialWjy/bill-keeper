<template>
  <div style="padding: 20px">
    <!-- 顶部按钮 -->
    <el-button type="primary" @click="openAddDialog"> 新增用户 </el-button>
    <!-- 查询 -->
    <el-input
      v-model="search"
      placeholder="请输入用户名"
      clearable
      style="width: 200px"
    />
    <el-button type="primary" @click="getList">查询</el-button>
    <section class="table-class">
      <!-- 列表 -->
      <el-table
        height="100%"
        :data="list"
        type="index"
        style="width: 100%; margin-top: 20px"
        border
      >
        <el-table-column type="index" label="序号" width="50" />
        <el-table-column prop="id" label="ID" />
        <el-table-column prop="name" label="姓名" />
        <el-table-column prop="username" label="用户名" />
        <el-table-column prop="age" label="年龄" />
        <el-table-column label="操作" width="120">
          <template #default="scope">
            <el-button link type="primary" @click="edit(scope.row)"
              >编辑</el-button
            >
            <el-button link type="primary" @click="addBill(scope.row)"
              >记账</el-button
            >
            <el-button link type="danger" @click="del(scope.row.id)"
              >删除</el-button
            >
          </template>
        </el-table-column>
      </el-table>
    </section>
    <section class="pagenation">
      <el-pagination
        v-model:current-page="page"
        v-model:page-size="pageSize"
        size="small"
        :total="total"
        :page-count="totalPages"
        layout="total, sizes, prev, pager, next, jumper"
        @size-change="getList"
        @current-change="getList"
      />
    </section>

    <!-- ====================== -->
    <!-- 新增用户弹窗 -->
    <!-- ====================== -->
    <el-dialog v-model="dialogVisible" title="新增用户" width="500px">
      <el-form :model="form" :rules="rules" ref="formRef" label-width="80px">
        <el-form-item label="用户名" prop="username">
          <el-input v-model="form.username" placeholder="请输入用户名" />
        </el-form-item>
        <el-form-item label="密码" prop="password">
          <el-input v-model="form.password" placeholder="请输入密码" />
        </el-form-item>
        <el-form-item label="姓名" prop="name">
          <el-input v-model="form.name" placeholder="请输入姓名" />
        </el-form-item>
        <el-form-item label="年龄" prop="age">
          <el-input
            v-model.number="form.age"
            placeholder="请输入年龄"
            type="number"
          />
        </el-form-item>
      </el-form>

      <template #footer>
        <el-button @click="dialogVisible = false">取消</el-button>
        <el-button type="primary" @click="submitAdd">确认添加</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, onMounted } from "vue";
import { ElMessage, ElPagination } from "element-plus";
import { userSearchApi, userDeleteApi, userAddApi } from "../api/user";
import { useRouter } from "vue-router";

const router = useRouter();
const list = ref([]);
const dialogVisible = ref(false);
const formRef = ref(null);
const page = ref(1);
const pageSize = ref(10);
const total = ref(0);
const totalPages = ref(0);
const search = ref("");

// 表单数据
const form = ref({
  username: "",
  age: "",
  name: "",
  password: "",
});

// 表单校验规则
const rules = ref({
  username: [{ required: true, message: "请输入用户名", trigger: "blur" }],
  age: [{ required: true, message: "请输入年龄", trigger: "blur" }],
  name: [{ required: true, message: "请输入姓名", trigger: "blur" }],
  password: [{ required: true, message: "请输入密码", trigger: "blur" }],
});

// 获取列表
const getList = async () => {
  const res = await userSearchApi({
    page: page.value,
    pageSize: pageSize.value,
    name: search.value,
  });
  list.value = res.data.list || [];
  total.value = res.data.total || 0;
  totalPages.value = Math.ceil(total.value / pageSize.value) || 0;
};

// 删除
const del = async (id) => {
  await userDeleteApi(id);
  ElMessage.success("删除成功");
  getList();
};

// 打开新增弹窗
const openAddDialog = () => {
  dialogVisible.value = true;
  form.value = { username: "", age: "", name: "", password: "" }; // 清空表单
};

// 提交新增
const submitAdd = async () => {
  await formRef.value.validate();
  await userAddApi(form.value);
  ElMessage.success("添加成功");
  dialogVisible.value = false;
  getList(); // 刷新列表
};

// 编辑（预留）
const edit = (row) => {
  router.push("/bill");
};

const addBill = (row) => {
  router.push("/bill");
};

onMounted(() => getList());
</script>
<style scoped>
.table-class {
  height: 400px;
}
.pagenation {
  width: 100%;
  display: flex;
  justify-content: flex-end;
  margin-top: 10px;
}
</style>
