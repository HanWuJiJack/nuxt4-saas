<script setup lang="ts">
definePageMeta({
    layout: "open"
})
const authStore = useAuthStore() // 直接用就好，不需要导入
async function getUser(){
  const data = await authStore.fetchUser()
  // console.log("data", data)
}

</script>

<template>
  <div>pinia使用</div>
  <div>userInfo: {{ authStore.userInfo}}</div>
  <div>getter: {{ authStore.name}}</div>
  <div> <button @click="getUser">点我</button></div>
</template>