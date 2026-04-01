import { createApp } from "vue";
import App from "./App.vue";
import router from "./router";
import ElementPlus from "element-plus";
import "element-plus/dist/index.css";
// 国际化
import zhCn from "element-plus/es/locale/lang/zh-cn";
import request from "./utils/request";

const app = createApp(App);
app.config.globalProperties.$request = request;
app
  .use(router)
  .use(ElementPlus, {
    locale: zhCn,
  })
  .mount("#app");
