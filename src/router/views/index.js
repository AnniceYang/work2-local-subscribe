import Layout from "@/page/index/";

export default [
  {
    path: "/info",
    component: Layout,
    redirect: "/info/index",
    children: [
      {
        path: "index",
        name: "personalInfo", // 英文key，不做翻译
        meta: { titleKey: "common.personalInformation" }, // 存翻译key
        component: () =>
          import(/* webpackChunkName: "page" */ "@/views/admin/user/info"),
      },
    ],
  },
];
