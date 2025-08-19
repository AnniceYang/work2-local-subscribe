import request from "@/router/axios";

// app升级管理查询（分页参数走 params，搜索条件走 data）
export function qryAppVersion(params, data = {}) {
  return request({
    url: "/admin/app/upgrade/page",
    method: "post",
    params, // 分页参数
    data, // 搜索条件，即使空也传 {}
  });
}

// 修改App升级管理信息
export function modifyAppVersion(data) {
  return request({
    url: "/admin/app/upgrade/edit",
    method: "post",
    data,
  });
}

// 通过id删除app升级管理信息
export function delAppVersion(data) {
  return request({
    url: "/admin/app/upgrade/del",
    method: "post",
    data,
  });
}

// 新增App管理信息
export function saveAppVersion(data) {
  return request({
    url: "/admin/app/upgrade/save",
    method: "post",
    data,
  });
}

// 版本查询
export function qryVersion(query) {
  return request({
    url: "/admin/config/version/page",
    method: "get",
    params: query,
  });
}

// 修改版本号信息
export function modifyVersion(data) {
  return request({
    url: "/admin/config/version/edit",
    method: "post",
    data,
  });
}

// 通过id删除版本号信息
export function delVersion(params) {
  return request({
    url: "/admin/config/version/del",
    method: "post",
    params,
  });
}

// 新增版本号信息
export function saveVersion(data) {
  return request({
    url: "/admin/config/version/save",
    method: "post",
    data,
  });
}

// 用户列表 查询
export function qryAppUser(query) {
  return request({
    url: "/admin/lsyuser/page",
    method: "get",
    params: query,
  });
}

// 安装商列表 查询
export function qryinstallUser() {
  return request({
    url: "/admin/lsydevice/listAgent",
    method: "get",
  });
}

// 用户列表 查询
export function qryUser() {
  return request({
    url: "/admin/lsydevice/listEndUser",
    method: "get",
  });
}

// 冻结用户
export function lockAppUser(data) {
  return request({
    url: "/admin/lsyuser/lock",
    method: "post",
    data,
  });
}

// 通过id查询
export function qryAppUserInfo(query) {
  return request({
    url: "/admin/lsyuser/info",
    method: "get",
    params: query,
  });
}

// 通过id删除用户信息管理
export function delAppUser(data) {
  return request({
    url: "/admin/lsyuser/del",
    method: "post",
    data,
  });
}

// 用户电价设置详情
export function getAppUserCellInfo() {
  return request({
    url: "/admin/lsyuserelecprice/info",
    method: "get",
  });
}

// 保存电价设置
export function saveAppUserCellInfo(data) {
  return request({
    url: "/admin/lsyuserelecprice/save",
    method: "post",
    data,
  });
}

// 根据用户查询电价设置详情  userId 传0
export function getDefaultCellInfo(query) {
  return request({
    url: "/admin/lsyuserelecprice/user/info",
    method: "get",
    params: query,
  });
}

// 默认电价设置
export function saveDefaultCellInfo(data) {
  return request({
    url: "/admin/lsyuserelecprice/default/save",
    method: "post",
    data,
  });
}
