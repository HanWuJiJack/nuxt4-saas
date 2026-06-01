<!-- 当您有pages/目录时，需要使用<NuxtPage>组件来显示当前页面： -->
<template>
  <UApp class="min-h-screen bg-gray-100 text-black" :toaster="toaster">
    <ClientOnly>
      <NuxtLoadingIndicator color="#348feb" :duration="2000" :throttle="0" :height="3" />
      <GlobalModal />
      <LoginModal />
      <div v-if="loading.isLoading" class="bg-black/10 fixed inset-0 z-[999999] flex items-center justify-center">
        <div class="animate-spin h-8 w-8 border-2 border-primary border-t-transparent rounded-full"></div>
      </div>
    </ClientOnly>

    <nuxt-layout>
      <nuxt-page />
    </nuxt-layout>
  </UApp>
</template>
<script setup>
import { eventBus, modalBus } from '~/utils/eventBus'
const colorMode = useColorMode()
const loading = useGlobalLoadingStore()
const toaster = { position: 'top-right' }
onMounted(() => {
  const savedTheme = localStorage.getItem('theme')
  if (savedTheme) {
    colorMode.preference = savedTheme
  }
})
watch(() => colorMode.preference, (newVal) => {
  localStorage.setItem('theme', newVal)
})
const toast = useToast()
const modalStore = useModalStore()   // 你的全局模态框 store

// 监听 toast 事件
eventBus.on('toast', (payload) => {
  toast.add(payload)
})


// 监听 token 过期事件
eventBus.on('token-expired', () => {
  // console.log(route.path)
  // 防重复弹窗
  if (modalStore.isOpen) return

  const onRelogin = async () => {
    const userStore = useAuthStore()
    await userStore.loginOut()
  }

  modalStore.showExpiredModal({
    onRelogin,
    title: '登录已过期',
    description: '当前登录状态已失效，请重新登录',
    buttonText: '重新登录'
  })
})
</script>