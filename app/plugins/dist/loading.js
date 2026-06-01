"use strict";
exports.__esModule = true;
// plugins/loading.ts
var vue_1 = require("vue");
var LoadingComponent = {
    name: 'LoadingMask',
    template: "\n    <div class=\"absolute inset-0 flex items-center justify-center bg-white/60 z-50\">\n      <div class=\"animate-spin h-6 w-6 border-2 border-primary border-t-transparent rounded-full\"></div>\n    </div>\n  "
};
exports["default"] = defineNuxtPlugin(function (nuxtApp) {
    nuxtApp.vueApp.directive('loading', {
        mounted: function (el, binding) {
            el.style.position = 'relative';
            var app = vue_1.createApp(LoadingComponent);
            var instance = app.mount(document.createElement('div'));
            el.__loading_el = instance.$el;
            el.__loading_app = app;
            if (binding.value) {
                el.appendChild(el.__loading_el);
            }
        },
        updated: function (el, binding) {
            if (binding.value && !el.contains(el.__loading_el)) {
                el.appendChild(el.__loading_el);
            }
            if (!binding.value && el.contains(el.__loading_el)) {
                el.removeChild(el.__loading_el);
            }
        },
        unmounted: function (el) {
            if (el.__loading_el && el.contains(el.__loading_el)) {
                el.removeChild(el.__loading_el);
            }
        }
    });
});
