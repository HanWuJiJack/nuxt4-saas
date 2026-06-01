<script setup lang="ts">
import type { NuxtError } from '#app'

const props = defineProps<{
  error: NuxtError
}>()
</script>

<template>
  <div class="min-h-screen flex flex-col items-center justify-center gap-4">
    <h1 class="text-4xl font-bold">
      {{ props.error.statusCode }}
    </h1>

    <p class="text-gray-500">
      {{ props.error.message }}
    </p>

    <NuxtLink to="/" class="px-4 py-2 rounded bg-primary text-white">
      返回首页
    </NuxtLink>
  </div>
</template>