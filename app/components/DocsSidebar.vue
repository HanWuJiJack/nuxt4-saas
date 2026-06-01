<script setup lang="ts">
const { data: docs } = await useAsyncData(() =>
  queryCollection('content').all()
)

/**
 * 构建 tree
 */
function buildTree(list: any[]) {
  const tree: any[] = []
  const map = new Map()

  for (const item of list) {
    const parts = item.path.split('/').filter(Boolean)

    let current = tree
    let fullPath = ''

    parts.forEach((part, index) => {
      fullPath += '/' + part

      let node = map.get(fullPath)

      if (!node) {
        node = {
          name: part,
          path: fullPath,
          children: [],
          open: false // ⭐ 默认折叠
        }

        map.set(fullPath, node)
        current.push(node)
      }

      if (index === parts.length - 1) {
        node.type = 'file'
        node.title = item.title
      } else {
        node.type = 'dir'
      }

      current = node.children
    })
  }

  return tree
}

const tree = ref<any[]>([])

watchEffect(() => {
  tree.value = buildTree(docs.value || [])
})

/**
 * toggle folder
 */
function toggle(node: any) {
  node.open = !node.open
}
</script>

<template>
  <div>
    <h2 class="title">目录</h2>

    <TreeNode :nodes="tree" @toggle="toggle" />
  </div>
</template>

<style scoped>
.title {
  font-weight: bold;
  margin-bottom: 12px;
}
</style>