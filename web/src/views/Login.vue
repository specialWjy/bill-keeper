<template>
  <div style="width: 400px; margin: 100px auto">
    <el-card>
      <el-form @submit.prevent="login">
        <el-form-item label="用户名">
          <el-input v-model="form.username" />
        </el-form-item>
        <el-form-item label="密码">
          <el-input v-model="form.password" type="password" />
        </el-form-item>
        <el-button type="primary" native-type="submit">登录</el-button>
        <el-button type="primary" link @click="abc">注册</el-button>
      </el-form>
    </el-card>
  </div>
  <el-dialog title="注册"  v-model="dialogVisible" width="500px">
    <el-form
      :model="registerForm"
      :rules="rules"
      ref="formRef"
      label-width="80px"
    >
      <el-form-item label="用户名" prop="username">
        <el-input v-model="registerForm.username" placeholder="请输入用户名" />
      </el-form-item>
      <el-form-item label="密码" prop="password">
        <el-input v-model="registerForm.password" placeholder="请输入密码" />
      </el-form-item>
    </el-form>
    <template #footer>
      <el-button @click="dialogVisible = false">取消</el-button>
      <el-button type="primary" @click="register">确认注册</el-button>
    </template>
  </el-dialog>
</template>

<script setup>
import { ref } from "vue";
import { useRouter } from "vue-router";
import { loginApi, registerApi } from "../api";
const router = useRouter();
const form = ref({ username: "", password: "" });
const dialogVisible = ref(false);
const registerForm = ref({ username: "", password: "" });
const formRef = ref(null);

const rules = ref({
  username: [{ required: true, message: "请输入用户名", trigger: "blur" }],
  password: [{ required: true, message: "请输入密码", trigger: "blur" }],
});

const login = async () => {
  const res = await loginApi({
    username: form.value.username,
    password: form.value.password,
  });
  console.log(res);
  // localStorage.setItem("token", res.data.token);
  // localStorage.setItem("user", JSON.stringify(res.data.user));
  router.push("/user/list");
};
const abc = () => {
  dialogVisible.value = !dialogVisible.value;
};
const register = async () => {
  await formRef.value.validate();
  dialogVisible.value = true;
  const res = await registerApi({
    username: registerForm.value.username,
    password: registerForm.value.password,
  });
  ElMessage.success("注册成功");
  dialogVisible.value = false;
};
</script>
