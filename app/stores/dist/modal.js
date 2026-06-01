"use strict";
exports.__esModule = true;
exports.useModalStore = void 0;
// stores/modal.ts
var pinia_1 = require("pinia");
exports.useModalStore = pinia_1.defineStore('globalModal', {
    state: function () { return ({
        isOpen: false,
        options: null,
        whitelist: ['/', '/login', '/about', '/pinia', '/midauth']
    }); },
    actions: {
        showExpiredModal: function (_a) {
            var _b = _a === void 0 ? {} : _a, _c = _b.onRelogin, onRelogin = _c === void 0 ? function () { } : _c, title = _b.title, description = _b.description, buttontxt = _b.buttontxt;
            this.options = {
                buttontxt: buttontxt || '退出登录',
                title: title || '登录已过期',
                description: description || '当前登录状态已失效，请重新登录',
                onConfirm: onRelogin
            };
            var route = useRoute();
            // console.log("route.path", route.path, !this.whitelist.includes(route.path))
            if (!this.whitelist.includes(route.path)) {
                if (route.path.indexOf("blog") == -1) {
                    this.isOpen = true;
                }
            }
        },
        close: function () {
            this.isOpen = false;
            this.options = null;
        }
    }
});
