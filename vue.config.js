/**
 * 配置参考:
 * https://cli.vuejs.org/zh/config/
 */
// const url = 'http://pigx-gateway:9999'
const url = "http://192.168.1.53:8887";
const CompressionWebpackPlugin = require("compression-webpack-plugin");
const productionGzipExtensions = ["js", "css"];
// vue.config.js 顶部引入
const CopyWebpackPlugin = require("copy-webpack-plugin");
const path = require("path");

module.exports = {
  publicPath: "./", // ✅ 核心配置，解决本地 file:// 加载失败问题
  lintOnSave: true,
  productionSourceMap: false,
  chainWebpack: (config) => {
    const entry = config.entry("app");
    entry.add("babel-polyfill").end();
    entry.add("classlist-polyfill").end();
  },
  css: {
    // 忽略 CSS order 顺序警告
    extract: { ignoreOrder: true },
  },
  configureWebpack: (config) => {
    const plugins = [];

    // ✅ 拷贝 version.js 到 dist 根目录
    plugins.push(
      new CopyWebpackPlugin([
        {
          from: path.resolve(__dirname, "src/version.js"),
          to: path.resolve(__dirname, "dist/version.js"),
        },
      ])
    );

    // ✅ gzip 插件（如果想开启压缩）
    // if (process.env.NODE_ENV === "production") {
    //   plugins.push(
    //     new CompressionWebpackPlugin({
    //       filename: "[path].gz[query]",
    //       algorithm: "gzip",
    //       test: new RegExp("\\.(" + productionGzipExtensions.join("|") + ")$"),
    //       threshold: 1024,
    //       minRatio: 0.99,
    //       deleteOriginalAssets: true,
    //     })
    //   );
    // 🔁 合并原有插件
    config.plugins = [...(config.plugins || []), ...plugins];
  },

  // ✅ devServer 可选，视项目是否需要代理
  // devServer: {
  //   disableHostCheck: false,
  //   port: 8887,
  //   proxy: {
  //     '/': {
  //       target: url,
  //       ws: false,
  //       pathRewrite: { '^/': '/' }
  //     }
  //   }
  // }
};
