"use strict";
exports.__esModule = true;
exports.logout = exports.getUserInfo = exports.setcookie = exports.loginApi = exports.getCodeImg = void 0;
var request_1 = require("~/utils/request");
// 获取验证码
function getCodeImg() {
    return request_1.request({
        url: '/proxy/captchaImage',
        method: 'get'
    });
}
exports.getCodeImg = getCodeImg;
// 登录
function loginApi(data) {
    return request_1.request({
        url: '/proxy/login',
        method: 'post',
        body: data
    });
}
exports.loginApi = loginApi;
// 设置 cookie
function setcookie(data) {
    return request_1.request({
        url: '/api/nuxt/setcookie',
        method: 'post',
        body: data
    });
}
exports.setcookie = setcookie;
// 获取个人信息
function getUserInfo() {
    return request_1.request({
        url: '/proxy/getInfo',
        method: 'get'
    });
}
exports.getUserInfo = getUserInfo;
// 退出方法
function logout() {
    return request_1.request({
        url: '/proxy/logout',
        method: 'post'
    });
}
exports.logout = logout;
