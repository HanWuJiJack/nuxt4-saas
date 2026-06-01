<template>
  <UModal :modal="true" :dismissible="false" :overlay="true" v-model:open="modalStore.isOpen" portal="body"
    :title="modalStore.options?.title" :description="modalStore.options?.description">
    <template #footer>
      <div class="mt-4 flex justify-end gap-2 w-full">
        <UButton color="primary" @click="handleConfirm">{{ modalStore.options?.buttontxt }}</UButton>
      </div>
    </template>
  </UModal>
</template>

<script setup lang="ts">
const modalStore = useModalStore()

function handleConfirm() {
  modalStore.options?.onConfirm?.()

  modalStore.close()
}
</script>