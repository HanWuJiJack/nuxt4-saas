"use strict";
exports.__esModule = true;
exports.modalBus = exports.toastBus = exports.eventBus = void 0;
var EventBus = /** @class */ (function () {
    function EventBus() {
        this.events = {};
    }
    EventBus.prototype.on = function (event, callback) {
        if (!this.events[event])
            this.events[event] = [];
        this.events[event].push(callback);
    };
    EventBus.prototype.emit = function (event, data) {
        var _a;
        (_a = this.events[event]) === null || _a === void 0 ? void 0 : _a.forEach(function (cb) { return cb(data); });
    };
    EventBus.prototype.off = function (event, callback) {
        if (!callback)
            delete this.events[event];
        else {
            var callbacks = this.events[event];
            if (callbacks) {
                var index = callbacks.indexOf(callback);
                if (index !== -1)
                    callbacks.splice(index, 1);
            }
        }
    };
    return EventBus;
}());
exports.eventBus = new EventBus();
// 导出一个简化的 toast 触发器，供任何地方使用
exports.toastBus = {
    success: function (title, description) {
        return exports.eventBus.emit('toast', { title: title, description: description, color: 'success' });
    },
    error: function (title, description) {
        return exports.eventBus.emit('toast', { title: title, description: description, color: 'error' });
    },
    warning: function (title, description) {
        return exports.eventBus.emit('toast', { title: title, description: description, color: 'warning' });
    },
    info: function (title, description) {
        return exports.eventBus.emit('toast', { title: title, description: description, color: 'info' });
    }
};
// 导出一个 modal 触发器
exports.modalBus = {
    showExpired: function (onRelogin, title, description, buttonText) {
        return exports.eventBus.emit('modal:expired', { onRelogin: onRelogin, title: title, description: description, buttonText: buttonText });
    }
};
