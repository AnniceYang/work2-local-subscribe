//  main.js 项目入口文件，vue根实例在这创建
//定义当前版本号（上线时修改版本号即可）
import CURRENT_APP_VERSION from "./version";

// 检查版本号 + 避免死循环刷新
const storedVersion = localStorage.getItem("app_version");
const refreshedFlag = sessionStorage.getItem("refreshed_by_version");

if (storedVersion !== CURRENT_APP_VERSION && !refreshedFlag) {
  localStorage.setItem("app_version", CURRENT_APP_VERSION);
  sessionStorage.setItem("refreshed_by_version", "1"); // 避免多次刷新
  console.log(`🚀 版本更新，清缓存并刷新页面`);

  // 清理缓存
  if (window.caches && typeof caches.keys === "function") {
    caches.keys().then((names) => names.forEach((name) => caches.delete(name)));
  }

  // 清 storage（除了版本号和刷新标记）
  Object.keys(localStorage).forEach((key) => {
    if (key !== "app_version") localStorage.removeItem(key);
  });

  sessionStorage.clear();
  sessionStorage.setItem("refreshed_by_version", "1");

  // 推荐使用 replace 避免产生历史记录污染
  window.location.replace(window.location.origin + window.location.pathname);
}

import "babel-polyfill";
import "classlist-polyfill";
import Vue from "vue";
import axios from "./router/axios";
import VueAxios from "vue-axios";
import App from "./App";
import "./permission"; // 权限
import "./error"; // 日志
import "./cache"; //页面缓冲
import router from "./router/router";
import store from "./store";
import { loadStyle } from "./util/util";
import * as urls from "@/config/env";
import { iconfontUrl, iconfontVersion } from "@/config/env";
import * as filters from "./filters"; // 全局filter
import ElementUI from "element-ui";
import "element-ui/lib/theme-chalk/index.css";
import "./styles/common.scss";
import AvueFormDesign from "@sscfaith/avue-form-design";
import basicContainer from "./components/basic-container/main";
import Avue from "@smallwei/avue";
import "@smallwei/avue/lib/index.css";
import Cookies from "js-cookie";
import i18n from "./lang"; // internationalization
Vue.use(ElementUI, {
  size: Cookies.get("size") || "medium", // set element-ui default size
  i18n: (key, value) => i18n.t(key, value),
});
// 全局混入图片加载错误
import failImg from "@/mixins/failImg.js";
Vue.mixin(failImg);

// import VueAMap from 'vue-amap'
// Vue.use(VueAMap)
// VueAMap.initAMapApiLoader({
//   key: 'd854a05d714fa0580a7d22c8f5880459',
//   plugin: ['AMap.Autocomplete', 'AMap.Geocoder', 'AMap.PlaceSearch', 'AMap.Scale', 'AMap.OverView', 'AMap.ToolBar', 'AMap.MapType', 'AMap.PolyEditor', 'AMap.CircleEditor'],
//   v: '1.4.4',
//   uiVersion: '1.0'
// })

// 插件 json 展示
Vue.use(router);

Vue.use(AvueFormDesign);

window.axios = axios;
Vue.use(VueAxios, axios);

Vue.use(ElementUI, {
  size: "small",
  menuType: "text",
});

Vue.use(Avue, {
  size: "small",
  menuType: "text",
});

// 注册全局容器
Vue.component("basicContainer", basicContainer);

// 加载相关url地址
Object.keys(urls).forEach((key) => {
  Vue.prototype[key] = urls[key];
});

// 加载过滤器
Object.keys(filters).forEach((key) => {
  Vue.filter(key, filters[key]);
});

// 动态加载阿里云字体库
iconfontVersion.forEach((ele) => {
  loadStyle(iconfontUrl.replace("$key", ele));
});

Vue.config.productionTip = false;

new Vue({
  router,
  store,
  i18n,
  render: (h) => h(App),
}).$mount("#app");

//定时检测新版本
setInterval(() => {
  console.log("[版本检查] 每分钟轮询一次 version.js");

  fetch(`/version.js?t=${Date.now()}`)
    .then((res) => res.text())
    .then((text) => {
      const match = text.match(/"(.+?)"/);
      const latestVersion = match ? match[1] : null;

      if (latestVersion && latestVersion !== CURRENT_APP_VERSION) {
        console.log("📢 检测到新版本：", latestVersion);

        // ✅ 加提示（不影响体验）
        Vue.prototype.$message({
          message: "检测到系统已更新，页面将于 3 秒后自动刷新以载入最新内容~",
          type: "info",
          duration: 3000,
        });

        setTimeout(() => {
          localStorage.setItem("app_version", latestVersion);
          window.location.reload();
        }, 3200); // 给个延迟，不要秒刷
      }
    })
    .catch((err) => {
      console.warn("版本检查失败", err);
    });
}, 60 * 1000);
