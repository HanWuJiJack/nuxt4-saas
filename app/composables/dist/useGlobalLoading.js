"use strict";
exports.__esModule = true;
exports.useGlobalLoading = void 0;
// composables/useGlobalLoading.ts
exports.useGlobalLoading = function () {
    var count = ref(0);
    var isLoading = ref(false);
    var start = function () {
        count.value += 1;
        isLoading.value = true;
        console.log("start", count.value);
        console.log("start", isLoading.value);
    };
    var done = function () {
        count.value -= 1;
        if (count.value < 0)
            count.value = 0;
        if (count.value == 0)
            isLoading.value = false;
        console.log("done", count.value);
        console.log("done", isLoading.value);
    };
    // const isLoading = computed(() => count.value > 0)
    // console.log(isLoading)
    return {
        start: start,
        done: done,
        isLoading: isLoading
    };
};
