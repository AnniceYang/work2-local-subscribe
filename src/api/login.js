import request from "@/router/axios";
import qs from "qs";

const scope = "server";

// 登录接口（禁止携带cookie和token）
export function loginByUsername(userName, password, code, randomStr) {
  const dataObj = qs.stringify({ username: userName, password: password });
  return request({
    url: "/auth/oauth/token",
    method: "post",
    params: {
      code,
      randomStr,
      grant_type: "password",
    },
    data: dataObj,
    withCredentials: false, // 不带cookie
    headers: {
      isToken: false, // 不带token
      "TENANT-ID": "1",
      Authorization: "Basic cGlnOnBpZw==", // 如果你需要基本认证头
    },
  });
}

export const refreshToken = (refresh_token) => {
  const grant_type = "refresh_token";
  return request({
    url: "/auth/oauth/token",
    headers: {
      isToken: false,
      "TENANT-ID": "1",
      Authorization: "Basic cGlnOnBpZw==",
    },
    method: "post",
    params: { refresh_token, grant_type, scope },
  });
};

export const loginByMobile = (mobile, code) => {
  const grant_type = "mobile";
  return request({
    url: "/auth/mobile/token/sms",
    headers: {
      isToken: false,
      "TENANT-ID": "1",
      Authorization: "Basic cGlnOnBpZw==",
    },
    method: "post",
    params: { mobile: "SMS@" + mobile, code: code, grant_type },
  });
};

export const loginBySocial = (state, code) => {
  const grant_type = "mobile";
  return request({
    url: "/auth/mobile/token/social",
    headers: {
      isToken: false,
      "TENANT-ID": "1",
      Authorization: "Basic cGlnOnBpZw==",
    },
    method: "post",
    params: { mobile: state + "@" + code, grant_type },
  });
};

export const getUserInfo = () => {
  return request({
    url: "/sys/user/info",
    method: "get",
  });
};

export const logout = () => {
  return request({
    url: "/sys/logout",
    method: "post",
    data: "",
  });
};

export function login(data) {
  return request({
    url: "/login?grant_type=admin",
    method: "post",
    data: data,
  });
  // return httpRequest({
  //   url: httpRequest.adornUrl('/login?grant_type=admin'),
  //   method: 'post',
  //   data: httpRequest.adornData(data)
  // })
}
// 获取验证码图片（登录页请求，禁止携带cookie和token）
export function verificationCode(query) {
  return request({
    url: "/sys/code",
    method: "get",
    params: {
      randomStr: query,
    },
    withCredentials: false, // 这里关闭携带cookie
    headers: {
      isToken: false, // 告诉请求拦截器不要加token
    },
  });

  // return httpRequest({
  //   url: httpRequest.adornUrl('/code'),
  //   method: 'get',
  //   params: {
  //     randomStr: query
  //   }
  // })
}
// 验证码校验
export function validateCodeHandler(query) {
  return request({
    url: "/ValidateCode",
    method: "get",
    params: query,
  });
  // return httpRequest({
  //   url: httpRequest.adornUrl('/ValidateCode'),
  //   method: 'get',
  //   params: query
  // })
}
