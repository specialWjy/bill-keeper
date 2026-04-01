<template>
  <!-- 修复：v-model:visible 双向绑定 -->
  <el-dialog v-model:visible="dialogVisible" title="新增用户" width="500px">
    <el-form :model="form" :rules="rules" ref="formRef" label-width="80px">
      <el-form-item label="用户名" prop="username">
        <el-input v-model="form.username" placeholder="请输入用户名" />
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
      <el-button @click="handleCancel">取消</el-button>
      <el-button type="primary" @click="submit">确认添加</el-button>
    </template>
  </el-dialog>
</template>

<script setup>
import { ref, defineProps, defineEmits, watch } from "vue";
import { ElMessage, ElDialog, ElForm, ElFormItem, ElInput, ElButton, } from "element-plus";
import { userAddApi } from "../../api/user";

// 1. 定义 props
const props = defineProps({
  visible: {
    type: Boolean,
    default: false,
  },
});

// 2. 定义 emit（用于双向绑定 + 成功回调）
const emit = defineEmits(["update:visible", "success"]);

// 3. 子组件内部维护弹窗状态（关键！）
const dialogVisible = ref(props.visible);

// 4. 监听父组件传的 visible，同步到子组件
watch(
  () => props.visible,
  (val) => {
    dialogVisible.value = val;
  },
);

// 表单
const formRef = ref(null);
const form = ref({
  username: "",
  age: "",
});

// 校验规则
const rules = ref({
  username: [{ required: true, message: "用户名不能为空", trigger: "blur" }],
  age: [{ required: true, message: "年龄不能为空", trigger: "blur" }],
});

// 取消按钮
const handleCancel = () => {
  dialogVisible.value = false;
  // 重置表单
  formRef.value?.resetFields();
  form.value = { username: "", age: "" };
};

// 提交新增
const submit = async () => {
  await formRef.value.validate();
  await userAddApi(form.value);

  ElMessage.success("新增成功");
  dialogVisible.value = false;
  // 重置表单
  formRef.value?.resetFields();
  form.value = { username: "", age: "" };
  // 通知父组件刷新列表
  emit("success");
};
</script>
