<script setup lang="ts">
defineProps<{
    nodes: any[]
}>()

const emit = defineEmits(['toggle'])
</script>

<template>
    <ul class="tree">
        <li v-for="node in nodes" :key="node.path">

            <!-- 文件 -->
            <NuxtLink v-if="node.type === 'file'" :to="'/blog' + node.path" class="item file" active-class="active">
                {{ node.title || node.name }}
            </NuxtLink>

            <!-- 文件夹 -->
            <div v-else>
                <div class="folder" @click="emit('toggle', node)">
                    <span>
                        <!-- {{ node.open ? '📂' : '📁' }} -->
                        {{ node.name }}
                    </span>

                    <span class="arrow">
                        {{ node.open ? '▾' : '▸' }}
                    </span>
                </div>

                <!-- ⭐ 收缩核心 -->
                <TreeNode v-if="node.open" :nodes="node.children" @toggle="$emit('toggle', $event)" />
            </div>

        </li>
    </ul>
</template>

<style scoped>
.tree {
    padding-left: 12px;
    /* border-left: 1px solid #eee; */
}

.item {
    display: block;
    padding: 6px 8px;
    border-radius: 6px;
    text-decoration: none;
}

.item:hover {
    background: #f5f5f5;
}

.active {
    background: #e5e5e5;
    font-weight: bold;
}

.folder {
    display: flex;
    justify-content: space-between;
    padding: 6px 8px;
    cursor: pointer;
    font-weight: 600;
    color: #555;
    border-radius: 6px;
}

.folder:hover {
    background: #f5f5f5;
}

.arrow {
    opacity: 0.6;
}
</style>