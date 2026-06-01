<script setup lang="ts">
definePageMeta({
  layout: "open"
})

const route = useRoute()

const slug = computed(() => {
  const s = route.params.slug
  return Array.isArray(s) ? s.join('/') : s
})

const path = computed(() => `/${slug.value}`)

const { data: page } = await useAsyncData(
  () => `page-${path.value}`,
  () =>
    queryCollection('content')
      .path(path.value)
      .first()
)



if (!page.value) {
  throw createError({
    statusCode: 404,
    statusMessage: 'Page not found'
  })
}
</script>

<template>
  <div class="flex gap-6 docs-layout">
    <!-- 侧边栏 -->
    <aside class="sidebar">
      <DocsSidebar />
    </aside>

    <!-- 内容 -->
    <main class="content">
      <ContentRenderer :value="page" />
    </main>
  </div>
</template>

<style scoped>
.docs-layout {
  height: calc(100vh - 130px);
  /* ❗减去 header 高度 */
  display: flex;
  overflow: hidden;
  /* margin: 0 auto; */
  flex-direction: row;
  justify-content: center;
  /* align-content: center; */
}

/* 左侧目录 */
.sidebar {
  width: 260px;
  border-right: 1px solid #eee;
  overflow-y: auto;
  padding: 16px;
}

/* 内容区 */
.content {
  flex: 1;
  overflow-y: auto;
  padding: 32px;
  max-width: 900px;
  /* margin: 0 auto; */
  line-height: 1.7;
}
</style>