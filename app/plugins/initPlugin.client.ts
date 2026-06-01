export default defineNuxtPlugin((nuxtApp) => {
    const ModalStore = useModalStore()
    const route = useRoute()
    if (!ModalStore.whitelist.includes(route.path)) {
        if (route.path.indexOf("blog") == -1) {
            const userStore = useAuthStore()
            userStore.fetchUser()
        }
    }
})