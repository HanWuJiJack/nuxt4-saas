<script setup lang="ts">
definePageMeta({
    layout: "open"
})
// 使用 useColorMode 获取当前主题模式，并定义切换方法
const colorMode = useColorMode()
const isDark = computed({
  get() {
    return colorMode.value === 'dark'
  },
  set(newVal: boolean) {
    // console.log(newVal)
    colorMode.preference = newVal ? 'dark' : 'light'
  }
})
</script>

<template>
  <UButton
    :icon="isDark ? 'i-heroicons-moon-20-solid' : 'i-heroicons-sun-20-solid'"
    :aria-label="`切换到${isDark ? '亮色' : '暗色'}模式`"
    @click="isDark = !isDark"
  />
</template>