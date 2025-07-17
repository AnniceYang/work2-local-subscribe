//打包前自动生成version.js的脚本
// update-version.js
const fs = require("fs");
const path = "./src/version.js";
const metaPath = "./.version-meta.json";

const now = new Date();
const yyyy = now.getFullYear();
const mm = String(now.getMonth() + 1).padStart(2, "0");
const dd = String(now.getDate()).padStart(2, "0");
const today = `${yyyy}-${mm}-${dd}`;

// 默认小版本
let minor = "1.0";

// 读取或初始化 .version-meta.json
let versionMeta = {};
if (fs.existsSync(metaPath)) {
  versionMeta = JSON.parse(fs.readFileSync(metaPath, "utf-8") || "{}");
}

// 如果是今天，版本号递增 0.1
if (versionMeta.date === today) {
  // 取当前小版本，拆成数字加小数点
  let currentMinor = parseFloat(versionMeta.minor) || 1.0;
  // 加 0.1，保留一位小数
  currentMinor = (currentMinor + 0.1).toFixed(1);
  minor = currentMinor;
}

// 保存新版本元数据
versionMeta = {
  date: today,
  minor,
};

// 拼接版本字符串
const versionString = `v${today}-${minor}`;

try {
  // 写回版本元数据文件
  fs.writeFileSync(metaPath, JSON.stringify(versionMeta, null, 2));
  // 写入前端可用的版本文件
  fs.writeFileSync(path, `export default "${versionString}";\n`);
  console.log(`✅ 版本号文件已生成: ${versionString}`);
} catch (err) {
  console.error("❌ 生成版本号失败：", err);
}
