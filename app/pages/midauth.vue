<script setup lang="ts">

definePageMeta({
    layout: "open",
    middleware: [
        function (to, from) {
            // 自定义内联中间件
        },
        'auth',
    ],
});

</script>

<template>
    <div>middleware使用</div>
</template>