<script setup lang="ts">
const route = useRoute()

const menus = [
  { label: '首页', to: '/' },
  { label: '关于', to: '/about' },
  { label: '博客', to: '/blog/app' },
  // { label: 'Pinia', to: '/pinia' },
  // { label: '中间件', to: '/midauth' },
  // 👇 改成 action
  { label: '登录', action: 'login', to: '/login' }
]

const mobileOpen = ref(false)

// 路由切换自动关闭
watch(() => route.fullPath, () => {
  mobileOpen.value = false
})
const loginModal = useLoginModalStore()

const handleMenuClick = (item: any) => {
  if (item.action === 'login') {
    loginModal.open()
    return
  }

  if (item.to) {
    navigateTo(item.to)
  }
}
</script>

<template>
  <div class="min-h-screen flex flex-col bg-gray-100 dark:bg-neutral-950">

    <!-- HEADER -->
    <header class="sticky top-0 z-50 border-b border-gray-200 bg-white dark:bg-neutral-900">
      <div class="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">

        <!-- logo -->
        <NuxtLink to="/" class="text-xl font-bold text-blue-600">
          MyBlog
        </NuxtLink>

        <!-- desktop nav -->
        <nav class="hidden md:flex items-center gap-2">
          <NuxtLink v-for="item in menus" :key="item.to" class="rounded-lg px-4 py-2 text-sm font-medium transition"
            :class="route.path === item.to
              ? 'bg-blue-500 text-white'
              : 'text-gray-600 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-neutral-800'"
            @click.prevent="handleMenuClick(item)">
            {{ item.label }}
          </NuxtLink>
          <!-- login 单独按钮 -->
          <!-- <UButton v-for="item in menus" :key="item.label" :class="route.path === item.to
            ? 'bg-blue-500 text-white'
            : 'text-gray-600 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-neutral-800'"
            @click="handleMenuClick(item)">
            {{ item.label }}
          </UButton> -->
        </nav>

        <!-- mobile button -->
        <button class="md:hidden p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-neutral-800" @click="mobileOpen = true">
          ☰
        </button>

      </div>
    </header>

    <!-- OVERLAY -->
    <transition name="fade">
      <div v-if="mobileOpen" class="fixed inset-0 z-50 bg-black/40" @click="mobileOpen = false" />
    </transition>

    <!-- DRAWER -->
    <transition name="slide">
      <aside v-if="mobileOpen" class="fixed left-0 top-0 z-50 h-full w-72 bg-white dark:bg-neutral-900 shadow-xl">
        <!-- top -->
        <div class="flex items-center justify-between px-6 h-16 border-b dark:border-neutral-800">
          <span class="font-bold text-blue-600">Menu</span>
          <button @click="mobileOpen = false">✕</button>
        </div>

        <!-- nav -->
        <div class="p-4 flex flex-col gap-2">
          <NuxtLink v-for="item in menus" :key="item.to" :to="item.to"
            class="rounded-lg px-4 py-3 text-sm font-medium transition" :class="route.path === item.to
              ? 'bg-blue-500 text-white'
              : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-neutral-800'">
            {{ item.label }}
          </NuxtLink>
        </div>
      </aside>
    </transition>

    <!-- MAIN -->
    <main class="flex-1 p-0">
      <slot />
    </main>

    <!-- FOOTER -->
    <footer class="border-t border-gray-200 bg-white dark:border-neutral-800 dark:bg-neutral-900">
      <div class="mx-auto flex h-16 max-w-7xl items-center justify-between px-6 text-sm text-gray-500">
        <div>© 2026 ssxx</div>
        <div>Powered by Nuxt 4</div>
      </div>
    </footer>

  </div>
</template>

<!-- animations -->
<style scoped>
.fade-enter-active,
.fade-leave-active {
  transition: opacity .2s;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

.slide-enter-active,
.slide-leave-active {
  transition: transform .25s ease;
}

.slide-enter-from,
.slide-leave-to {
  transform: translateX(-100%);
}
</style>