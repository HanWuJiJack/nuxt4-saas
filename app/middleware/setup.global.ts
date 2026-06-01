export default defineNuxtRouteMiddleware((to, from) => {
    //   if (to.params.id === '1') {
    //     return abortNavigation()
    //   }
    //   // 在实际应用中，你可能不会将每个路由重定向到 `/`
    //   // 但在重定向之前检查 `to.path` 很重要，否则可能导致无限重定向循环
    //   if (to.path !== '/') {
    //     return navigateTo('/')
    //   }
    console.log("全局中间件-setup.global.ts")
})