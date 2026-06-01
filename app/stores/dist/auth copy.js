"use strict";
exports.__esModule = true;
exports.useLoginModalStore = void 0;
var pinia_1 = require("pinia");
exports.useLoginModalStore = pinia_1.defineStore('loginModalStore', {
    state: function () { return ({
        isOpen: false
    }); },
    actions: {
        open: function () {
            this.isOpen = true;
        },
        close: function () {
            this.isOpen = false;
        }
    }
});
