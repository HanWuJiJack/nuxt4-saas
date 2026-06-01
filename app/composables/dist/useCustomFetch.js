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
exports.__esModule = true;
exports.useCustomFetch = void 0;
exports.useCustomFetch = function (url, options) {
    return createUseFetch(function (callerOptions) {
        return __assign({ $fetch: base, lazy: false, timeout: 10000 }, callerOptions);
    })(url, options);
};
