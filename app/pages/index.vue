<script setup lang="ts">
definePageMeta({
    layout: "open"
})

useSeoMeta({
    title: '开发者博客',
    description: 'Java / Vue3 / 前端开发者个人博客',
    ogTitle: '开发者博客',
    ogDescription: 'Java + Vue3 + 前端开发经验分享',
    ogType: 'website'
})
</script>

<template>
    <div class="min-h-screen bg-gray-50 dark:bg-neutral-950">

        <!-- HERO -->
        <section class="max-w-5xl mx-auto px-6 pt-24 pb-16 text-center">

            <div class="text-5xl font-bold tracking-tight">
                👨‍💻 Full Stack Developer
            </div>

            <p class="mt-4 text-gray-600 dark:text-gray-300 text-lg">
                Java 后端 · Vue3 前端 · Node / Nuxt 开发
            </p>

            <p class="mt-2 text-gray-500">
                构建高性能 Web 应用 & 可扩展系统架构
            </p>

            <!-- CTA -->
            <div class="mt-8 flex justify-center gap-4">
                <NuxtLink to="/blog/app"
                    class="px-6 py-3 rounded-xl bg-blue-600 text-white font-medium hover:bg-blue-700 transition">
                    📚 查看博客
                </NuxtLink>

                <NuxtLink to="/about"
                    class="px-6 py-3 rounded-xl border border-gray-300 dark:border-neutral-700 hover:bg-gray-100 dark:hover:bg-neutral-900 transition">
                    关于我
                </NuxtLink>
            </div>
        </section>

        <!-- SKILLS -->
        <section class="max-w-5xl mx-auto px-6 py-10">

            <h2 class="text-xl font-bold mb-6">⚙️ 技术栈</h2>

            <div class="grid grid-cols-1 md:grid-cols-3 gap-4">

                <div class="p-5 rounded-xl bg-white dark:bg-neutral-900 shadow-sm">
                    <h3 class="font-semibold text-blue-600">Backend</h3>
                    <p class="mt-2 text-sm text-gray-600 dark:text-gray-300">
                        Java · Spring Boot · MySQL · Redis · RabbitMQ · Go
                    </p>
                </div>

                <div class="p-5 rounded-xl bg-white dark:bg-neutral-900 shadow-sm">
                    <h3 class="font-semibold text-green-600">Frontend</h3>
                    <p class="mt-2 text-sm text-gray-600 dark:text-gray-300">
                        Vue3 · Nuxt4 · TypeScript · Tailwind · ECharts
                    </p>
                </div>

                <div class="p-5 rounded-xl bg-white dark:bg-neutral-900 shadow-sm">
                    <h3 class="font-semibold text-purple-600">DevOps</h3>
                    <p class="mt-2 text-sm text-gray-600 dark:text-gray-300">
                        Docker · Nginx · Linux · CI/CD · PM2
                    </p>
                </div>

            </div>
        </section>

        <!-- EXPERIENCE -->
        <section class="max-w-5xl mx-auto px-6 py-10">

            <h2 class="text-xl font-bold mb-6">📦 项目经验</h2>

            <div class="space-y-4">

                <div class="p-5 rounded-xl bg-white dark:bg-neutral-900">
                    <div class="font-semibold">企业级管理系统</div>
                    <p class="text-sm text-gray-600 mt-1">
                        Spring Boot + Vue3 + RBAC 权限 + 微服务架构
                    </p>
                </div>

                <div class="p-5 rounded-xl bg-white dark:bg-neutral-900">
                    <div class="font-semibold">数据可视化平台</div>
                    <p class="text-sm text-gray-600 mt-1">
                        ECharts + WebSocket 实时数据分析系统
                    </p>
                </div>

                <div class="p-5 rounded-xl bg-white dark:bg-neutral-900">
                    <div class="font-semibold">个人 AI 知识库</div>
                    <p class="text-sm text-gray-600 mt-1">
                        Nuxt + LangChain + 向量数据库
                    </p>
                </div>

            </div>
        </section>

        <!-- FOOTER CTA -->
        <section class="max-w-5xl mx-auto px-6 py-16 text-center">

            <div class="text-lg font-semibold">
                🚀 持续构建更高质量的系统与产品
            </div>

            <p class="text-gray-500 mt-2">
                欢迎查看我的技术文章与项目实践
            </p>

            <div class="mt-6">
                <NuxtLink to="/blog/app"
                    class="inline-block px-8 py-3 rounded-xl bg-black text-white dark:bg-white dark:text-black font-medium">
                    开始阅读 →
                </NuxtLink>
            </div>

        </section>

    </div>
</template>