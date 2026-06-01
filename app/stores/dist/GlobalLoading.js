"use strict";
exports.__esModule = true;
exports.useGlobalLoadingStore = void 0;
// stores/eGlobalLoading.ts
var pinia_1 = require("pinia");
exports.useGlobalLoadingStore = pinia_1.defineStore('globalLoading', {
    state: function () { return ({
        count: 0,
        isLoading: false
    }); },
    actions: {
        start: function () {
            this.count += 1;
            this.isLoading = true;
        },
        done: function () {
            this.count -= 1;
            if (this.count < 0)
                this.count = 0;
            if (this.count == 0)
                this.isLoading = false;
        }
    }
});
