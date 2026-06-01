"use strict";
exports.__esModule = true;
exports.toastEmitter = void 0;
// utils/toastEmitter.ts
var eventBus_1 = require("./eventBus");
exports.toastEmitter = {
    success: function (title, description) {
        return eventBus_1.eventBus.emit('toast', { title: title, description: description, color: 'success' });
    },
    error: function (title, description) {
        return eventBus_1.eventBus.emit('toast', { title: title, description: description, color: 'error' });
    },
    warning: function (title, description) {
        return eventBus_1.eventBus.emit('toast', { title: title, description: description, color: 'warning' });
    },
    info: function (title, description) {
        return eventBus_1.eventBus.emit('toast', { title: title, description: description, color: 'info' });
    }
};
