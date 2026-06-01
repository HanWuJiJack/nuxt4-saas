// export default defineNuxtPlugin((nuxtApp) => {
//     const router = useRouter()
//     const { progress, isLoading, start, finish, clear } = useLoadingIndicator({
//         duration: 2000,
//         throttle: 0,
//         // 这是默认的进度计算方式
//         estimatedProgress: (duration, elapsed) => (2 / Math.PI * 100) * Math.atan(elapsed / duration * 100 / 50)
//     })
//     router.beforeEach(() => {
//         start()
//     })
//     router.afterEach(() => {
//         setTimeout(() => {
//             finish()
//         }, 2000);
//     })
// })
"use strict";