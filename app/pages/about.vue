<script setup lang="ts">
definePageMeta({
  layout: "open"
})

useSeoMeta({
  title: '关于我',
  description: '一名专注于系统架构与全栈开发的工程师'
})
</script>

<template>
  <div class="min-h-screen bg-gray-50 dark:bg-neutral-950">

    <div class="max-w-3xl mx-auto px-6 py-16">

      <!-- intro -->
      <section>
        <h1 class="text-3xl font-bold">👨‍💻 关于我</h1>

        <p class="mt-4 text-gray-600 dark:text-gray-300 leading-relaxed">
          我是一名全栈开发者，主要专注于
          <strong>Java 后端系统设计</strong> 与
          <strong>Vue3 前端工程化</strong>。
        </p>

        <p class="mt-3 text-gray-600 dark:text-gray-300">
          我更关注系统的长期可维护性，而不是短期功能实现。
        </p>
      </section>

      <!-- philosophy -->
      <section class="mt-10">
        <h2 class="text-lg font-bold">🧠 开发理念</h2>

        <div class="mt-3 space-y-3 text-gray-600 dark:text-gray-300">
          <p>• 优先考虑架构清晰，而不是代码堆叠</p>
          <p>• 前端强调组件化与一致性体验</p>
          <p>• 后端强调解耦、扩展性与稳定性</p>
        </div>
      </section>

      <!-- timeline -->
      <section class="mt-10">
        <h2 class="text-lg font-bold">📍 发展路径</h2>

        <div class="mt-4 border-l pl-4 space-y-4 text-gray-600 dark:text-gray-300">

          <div>
            <div class="font-semibold">后端开发起点</div>
            <p class="text-sm">Java / Spring Boot / MySQL</p>
          </div>

          <div>
            <div class="font-semibold">前端扩展</div>
            <p class="text-sm">Vue2 → Vue3 → Nuxt4</p>
          </div>

          <div>
            <div class="font-semibold">全栈 & 架构</div>
            <p class="text-sm">系统设计 / 微服务 / 工程化</p>
          </div>

        </div>
      </section>

      <!-- contact -->
      <section class="mt-12">
        <h2 class="text-lg font-bold">📫 联系</h2>

        <p class="mt-2 text-gray-600 dark:text-gray-300">
          欢迎技术交流 / 架构讨论
        </p>
      </section>

    </div>
  </div>
</template>