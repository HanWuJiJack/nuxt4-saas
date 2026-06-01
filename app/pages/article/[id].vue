<script setup lang="ts">
import {useRoute} from "vue-router";
definePageMeta({
  validate: async (route) => {
    // 检查 id 是否为数字
    return /^\d+$/.test(route.params.id as string) // 匹配失败会跳转到404页面
  }
})


const route = useRoute()
const articleId = route.params.id

</script>

<template>
  <div>
    文章详情页面： 文章id {{ articleId }}
  </div>
</template>