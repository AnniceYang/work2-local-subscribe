import store from "@/store";
const RouterPlugin = function () {
  this.$router = null;
  this.$store = null;
};
RouterPlugin.install = function (router, store) {
  console.log("3-------------");
  console.log(this);
  this.$router = router;
  this.$store = store;
  function isURL(s) {
    return /^http[s]?:\/\/.*/.test(s);
  }
  function objToform(obj) {
    const result = [];
    Object.keys(obj).forEach((ele) => {
      result.push(`${ele}=${obj[ele]}`);
    });
    return result.join("&");
  }
  this.$router.$avueRouter = {
    // 全局配置
    $website: this.$store.getters.website,

    // 用 Set 代替数组，方便高效判重
    routerNameSet: new Set(),
    routerPathSet: new Set(),
    routesAdded: false, // ✅ 初始化标志

    safe: this,
    // 设置标题
    setTitle: function (title) {
      // title = title ? `${title}——${this.$website.title}` : this.$website.title
      // title = title ? `${title}——${this.$t('common.websiteName')}` : this.$t('common.websiteName')
      document.title = title;
    },
    closeTag: (value) => {
      const tag = value || this.$store.getters.tag;
      this.$store.commit("DEL_TAG", tag);
    },
    // 处理路由
    getPath: function (params) {
      const { src } = params;
      let result = src || "/";
      if (src.includes("http") || src.includes("https")) {
        result = `/myiframe/urlPath?${objToform(params)}`;
      }
      return result;
    },
    // 正则处理路由
    vaildPath: function (list, path) {
      let result = false;
      list.forEach((ele) => {
        if (new RegExp("^" + ele + ".*", "g").test(path)) {
          result = true;
        }
      });
      return result;
    },
    // 设置路由值
    getValue: function (route) {
      let value = "";
      if (route.query.src) {
        value = route.query.src;
      } else {
        value = route.path;
      }
      return value;
    },
    // 动态路由
    formatRoutes: function (aMenu = [], first) {
      if (!Array.isArray(aMenu) || aMenu.length === 0) return;

      // 如果已经添加过路由了，直接跳过
      if (first && this.routesAdded) {
        console.warn("[avue-router] 已动态添加过路由，跳过重复注册");
        return;
      }

      const aRouter = [];
      const propsConfig = this.$website.menu.props;
      const propsDefault = {
        label:
          store.getters.language === "en-US"
            ? "nameEn"
            : store.getters.language === "it"
            ? "nameItaly"
            : "label",
        path: propsConfig.path || "path",
        icon: propsConfig.icon || "icon",
        children: propsConfig.children || "children",
        meta: propsConfig.meta || "meta",
      };

      if (aMenu.length === 0) return;

      // 初始化两组记录集合

      if (!this.routerNameSet) this.routerNameSet = new Set();
      if (!this.routerPathSet) this.routerPathSet = new Set();

      for (let i = 0; i < aMenu.length; i++) {
        const oMenu = aMenu[i];

        const name = oMenu[propsDefault.label];
        const path =
          first && oMenu[propsDefault.path]
            ? oMenu[propsDefault.path].replace("/index", "")
            : oMenu[propsDefault.path];

        // 路径和名称分别去重
        if (this.routerPathSet.has(path) || this.routerNameSet.has(name)) {
          continue; // 有重复，跳过
        }

        const component = "views" + oMenu.path;
        const icon = oMenu[propsDefault.icon];
        const children = oMenu[propsDefault.children];
        const meta = {
          keepAlive: Number(oMenu["keepAlive"]) === 1,
        };
        const isChild = children && children.length !== 0;

        const oRouter = {
          path: path,
          component(resolve) {
            if (first) {
              require(["../page/index"], resolve);
            } else if (isChild && !first) {
              require(["../page/index/layout"], resolve);
            } else {
              require([`../${component}.vue`], resolve);
            }
          },
          name: name,
          icon: icon,
          meta: meta,
          redirect: (() => {
            if (!isChild && first && !isURL(path)) return `${path}/index`;
            else return "";
          })(),
          children: !isChild
            ? (() => {
                if (first) {
                  if (!isURL(path)) oMenu[propsDefault.path] = `${path}/index`;
                  return [
                    {
                      component(resolve) {
                        require([`../${component}.vue`], resolve);
                      },
                      icon: icon,
                      name: name,
                      meta: meta,
                      path: "index",
                    },
                  ];
                }
                return [];
              })()
            : this.formatRoutes(children, false),
        };

        aRouter.push(oRouter);

        // 记录去重
        this.routerPathSet.add(path);
        this.routerNameSet.add(name);
      }

      if (first) {
        if (aRouter.length > 0) {
          this.safe.$router.addRoutes(aRouter);
        }
      } else {
        return aRouter;
      }
    },
  };
};
export default RouterPlugin;
