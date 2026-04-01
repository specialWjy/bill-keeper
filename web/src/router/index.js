import { createRouter, createWebHistory } from "vue-router";
import Login from "../views/Login.vue";
import UserList from "../views/UserList.vue";
import Bill from "../views/Bill.vue";

const routes = [
  { path: "/", redirect: "/login" },
  { path: "/login", component: Login },
  { path: "/user/list", component: UserList },
  { path: "/bill", component: Bill },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;
