<script setup lang="ts">
definePageMeta({
    layout: "default",
    name: '控制台'
})
const config = useRuntimeConfig()
const appConfig = useAppConfig()

console.log(appConfig)
// 客户端只能看到 public 里的内容
console.log(config.public.apiBase)

// 只有在 server/api 或 SSR 阶段（服务端）才能看到 apiSecret
if (import.meta.server) {
    console.log(config.apiSecret)
}
// definePageMeta({
//   layout: 'admin' // 对应 layouts/admin.vue 的文件名
// })
// await new Promise(r => setTimeout(r, 2000))
const loading = ref(false)
const userStore = useAuthStore()
const login = async () => {
    try {
        await userStore.fetchUser()
    } finally {
        loading.value = false
    }
}
</script>

<template>
    <div style="height: 2000px;">
        index页面 {{ config.public.apiBase }}
        <UButton @click="login" block size="xl" :loading="loading"
            class="justify-center h-12 text-base font-semibold rounded-xl">
            刷新
        </UButton>
    </div>
</template>