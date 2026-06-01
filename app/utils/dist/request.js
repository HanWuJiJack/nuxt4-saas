"use strict";
var __assign = (this && this.__assign) || function () {
    __assign = Object.assign || function(t) {
        for (var s, i = 1, n = arguments.length; i < n; i++) {
            s = arguments[i];
            for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p))
                t[p] = s[p];
        }
        return t;
    };
    return __assign.apply(this, arguments);
};
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __generator = (this && this.__generator) || function (thisArg, body) {
    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g;
    return g = { next: verb(0), "throw": verb(1), "return": verb(2) }, typeof Symbol === "function" && (g[Symbol.iterator] = function() { return this; }), g;
    function verb(n) { return function (v) { return step([n, v]); }; }
    function step(op) {
        if (f) throw new TypeError("Generator is already executing.");
        while (_) try {
            if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
            if (y = 0, t) op = [op[0] & 2, t.value];
            switch (op[0]) {
                case 0: case 1: t = op; break;
                case 4: _.label++; return { value: op[1], done: false };
                case 5: _.label++; y = op[1]; op = [0]; continue;
                case 7: op = _.ops.pop(); _.trys.pop(); continue;
                default:
                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }
                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }
                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }
                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }
                    if (t[2]) _.ops.pop();
                    _.trys.pop(); continue;
            }
            op = body.call(thisArg, _);
        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }
        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };
    }
};
exports.__esModule = true;
exports.request = exports.base = void 0;
// utils/request.ts
var eventBus_1 = require("./eventBus");
exports.base = $fetch.create({
    baseURL: '',
    onRequest: function (_a) {
        var options = _a.options;
        return __awaiter(this, void 0, void 0, function () {
            var loading, token;
            return __generator(this, function (_b) {
                if (process.client) {
                    loading = useGlobalLoadingStore();
                    loading.start();
                }
                token = useCookie('token').value;
                options.headers = __assign(__assign({}, options.headers), (token ? { Authorization: "Bearer " + token } : {}));
                return [2 /*return*/];
            });
        });
    },
    onResponse: function (_a) {
        var _b;
        var response = _a.response;
        return __awaiter(this, void 0, void 0, function () {
            var data, loading_1;
            return __generator(this, function (_c) {
                data = response._data;
                if (process.client) {
                    loading_1 = useGlobalLoadingStore();
                    setTimeout(function () { loading_1.done(); }, 1000);
                    if ((data === null || data === void 0 ? void 0 : data.code) !== 200) {
                        if (data.code === 401) {
                            eventBus_1.eventBus.emit('token-expired');
                            return [2 /*return*/, Promise.reject(data)];
                        }
                        eventBus_1.toastBus.error((data === null || data === void 0 ? void 0 : data.msg) || '请求失败');
                        return [2 /*return*/, Promise.reject(data)];
                    }
                }
                // 2. 新增：SSR 服务端 HTTP 状态码异常处理（比如 404, 500 真正的网络/网关错误）
                if (process.server) {
                    if ((data === null || data === void 0 ? void 0 : data.code) !== 200) {
                        throw showError({
                            statusCode: (data === null || data === void 0 ? void 0 : data.code) || 500,
                            statusMessage: (data === null || data === void 0 ? void 0 : data.msg) || 'SSR 后端接口网络异常',
                            fatal: true
                        });
                    }
                }
                return [2 /*return*/, (_b = data.data) !== null && _b !== void 0 ? _b : data];
            });
        });
    },
    onResponseError: function (_a) {
        var _b;
        var response = _a.response;
        return __awaiter(this, void 0, void 0, function () {
            var msg, loading_2;
            return __generator(this, function (_c) {
                msg = (_b = response === null || response === void 0 ? void 0 : response._data) === null || _b === void 0 ? void 0 : _b.msg;
                if (process.client) {
                    switch (response.status) {
                        case 401:
                            eventBus_1.toastBus.warning('登录失效', '请重新登录');
                            eventBus_1.eventBus.emit('token-expired');
                            break;
                        case 403:
                            eventBus_1.toastBus.warning('无权限', '禁止访问');
                            break;
                        case 500:
                            eventBus_1.toastBus.error('服务器错误', '请稍后重试');
                            break;
                        default:
                            eventBus_1.toastBus.error(msg || '网络异常');
                    }
                    loading_2 = useGlobalLoadingStore();
                    setTimeout(function () { loading_2.done(); }, 1000);
                }
                // 2. 新增：SSR 服务端 HTTP 状态码异常处理（比如 404, 500 真正的网络/网关错误）
                if (process.server) {
                    if (response.status === 401) {
                        return [2 /*return*/, navigateTo('/login')];
                    }
                    else {
                        throw showError({
                            statusCode: response.status || 500,
                            statusMessage: msg || 'SSR 后端接口网络异常',
                            fatal: true
                        });
                    }
                }
                return [2 /*return*/, Promise.reject((response === null || response === void 0 ? void 0 : response._data) || response)];
            });
        });
    }
});
exports.request = function (options) { return __awaiter(void 0, void 0, Promise, function () {
    var url, _a, method, body, query, headers, _b, showError, err_1;
    return __generator(this, function (_c) {
        switch (_c.label) {
            case 0:
                url = options.url, _a = options.method, method = _a === void 0 ? 'GET' : _a, body = options.body, query = options.query, headers = options.headers, _b = options.showError, showError = _b === void 0 ? true : _b;
                _c.label = 1;
            case 1:
                _c.trys.push([1, 3, , 4]);
                return [4 /*yield*/, exports.base(url, {
                        method: method,
                        body: body,
                        query: query,
                        headers: headers
                    })];
            case 2: return [2 /*return*/, _c.sent()];
            case 3:
                err_1 = _c.sent();
                return [2 /*return*/, Promise.reject(err_1)];
            case 4: return [2 /*return*/];
        }
    });
}); };
