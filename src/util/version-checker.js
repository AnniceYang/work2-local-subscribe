// 先引入 Vue，为了里面用 Vue.prototype.$message
import Vue from "vue";
import CURRENT_APP_VERSION from "@/version";

function checkVersionOnce() {
  return fetch(`/version.js?t=${Date.now()}`)
    .then((res) => res.text())
    .then((text) => {
      const match = text.match(/"(.+?)"/);
      const latestVersion = match ? match[1] : null;
      if (!latestVersion) return;

      console.log("📢 当前版本：", CURRENT_APP_VERSION);
      console.log("📢 最新版本：", latestVersion);

      if (latestVersion !== CURRENT_APP_VERSION) {
        Vue.prototype.$message &&
          Vue.prototype.$message({
            message: "检测到系统已更新，页面将于 3 秒后自动刷新以载入最新内容~",
            type: "info",
            duration: 3000,
          });

        setTimeout(() => {
          localStorage.setItem("app_version", latestVersion);
          window.location.reload();
        }, 3200);
      }
    })
    .catch((err) => {
      console.warn("版本检查失败", err);
    });
}

// 默认导出插件对象，安装时启动轮询
export default {
  install(Vue) {
    // 首次调用，马上执行一次
    checkVersionOnce();

    // 60 秒轮询检查
    setInterval(checkVersionOnce, 60 * 1000);
  },
};

// 单独导出函数，方便 router 等地方单独调用
export { checkVersionOnce };
