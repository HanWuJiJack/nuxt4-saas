"use strict";
exports.__esModule = true;
exports["default"] = defineNuxtPlugin(function (nuxtApp) {
    var ModalStore = useModalStore();
    var route = useRoute();
    if (!ModalStore.whitelist.includes(route.path)) {
        if (route.path.indexOf("blog") == -1) {
            var userStore = useAuthStore();
            userStore.fetchUser();
        }
    }
});
