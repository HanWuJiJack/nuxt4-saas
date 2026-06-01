<script setup lang="ts">
const route = useRoute()
console.log(route)
const colorMode = useColorMode()

const userStore = useAuthStore()

const isDark = computed({
  get: () => colorMode.value === 'dark',
  set: (val) => {
    colorMode.preference = val ? 'dark' : 'light'
  }
})

const logout = async () => {
  userStore.loginOut()
  await navigateTo('/auth')
}

/**
 * 树状菜单（后台常用结构）
 */
const menus = [
  {
    label: '控制台',
    icon: 'i-lucide-layout-dashboard',
    to: '/auth'
  },
  {
    label: '用户管理',
    icon: 'i-lucide-users',
    children: [
      {
        label: '用户列表',
        to: '/users'
      },
      {
        label: '角色权限',
        to: '/roles'
      }
    ]
  },
  {
    label: '系统管理',
    icon: 'i-lucide-settings',
    children: [
      {
        label: '系统配置',
        to: '/settings'
      },
      {
        label: '日志中心',
        to: '/logs'
      }
    ]
  }
]

// 默认展开的菜单
const openMenus = ref<string[]>(['用户管理'])

// 切换菜单展开/收缩的方法
const toggleMenu = (label: string) => {
  if (openMenus.value.includes(label)) {
    // 如果已经展开，则收起（从数组中移除）
    openMenus.value = openMenus.value.filter(item => item !== label)
  } else {
    // 如果是收起的，则展开（加入数组）
    openMenus.value.push(label)
  }
}
</script>

<template>
  <div class="h-screen flex bg-gray-100 dark:bg-neutral-950">

    <aside class="w-64 border-r border-gray-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 flex flex-col">

      <div class="h-16 flex items-center px-4 font-bold text-blue-500">
        Admin Panel
      </div>

      <div class="flex-1 overflow-y-auto px-2 py-3 space-y-1">

        <div v-for="item in menus" :key="item.label">

          <NuxtLink v-if="!item.children" :to="item.to"
            class="flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition" :class="route.path === item.to
              ? 'bg-blue-500 text-white'
              : 'text-gray-600 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-neutral-800'">
            <UIcon :name="item.icon" />
            {{ item.label }}
          </NuxtLink>

          <div v-else>
            <button @click="toggleMenu(item.label)"
              class="w-full flex items-center justify-between px-3 py-2 rounded-lg text-sm text-gray-600 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-neutral-800 transition">
              <div class="flex items-center gap-3">
                <UIcon :name="item.icon" />
                <span>{{ item.label }}</span>
              </div>
              <UIcon name="i-lucide-chevron-right" class="transition-transform duration-200"
                :class="{ 'rotate-90': openMenus.includes(item.label) }" />
            </button>

            <div v-show="openMenus.includes(item.label)" class="mt-1 space-y-1 pl-9">
              <NuxtLink v-for="child in item.children" :key="child.to" :to="child.to"
                class="block px-3 py-2 rounded-lg text-sm transition" :class="route.path === child.to
                  ? 'bg-blue-500 text-white'
                  : 'text-gray-600 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-neutral-800'">
                {{ child.label }}
              </NuxtLink>
            </div>
          </div>

        </div>
      </div>
    </aside>

    <div class="flex-1 flex flex-col">

      <header
        class="h-16 flex items-center justify-between px-6 border-b border-gray-200 dark:border-neutral-800 bg-white dark:bg-neutral-900">

        <div class="text-sm text-gray-500">
          {{ route.name }}
        </div>

        <div class="flex items-center gap-3">

          <UButton color="neutral" variant="ghost" size="sm" :icon="isDark ? 'i-lucide-moon' : 'i-lucide-sun'"
            @click="isDark = !isDark" />

          <UDropdownMenu :items="[
            [
              {
                label: '个人中心',
                icon: 'i-lucide-user',
                onSelect: () => navigateTo('/auth/profile')
              }
            ],
            [
              {
                label: '退出登录',
                icon: 'i-lucide-log-out',
                color: 'error',
                onSelect: logout
              }
            ]
          ]">

            <UButton variant="ghost" class="flex items-center gap-2">
              <UAvatar src="https://i.pravatar.cc/100" size="sm" />
              <span class="hidden md:inline">Admin</span>
            </UButton>

          </UDropdownMenu>

        </div>
      </header>

      <main class="flex-1 overflow-y-auto p-6">
        <slot />
      </main>

    </div>
  </div>
</template>