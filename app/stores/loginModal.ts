import { defineStore } from 'pinia'
export const useLoginModalStore = defineStore('loginModalStore', {
    state: () => ({
        isOpen: false,

    }),
    actions: {
        open() {
            this.isOpen = true

        },
        close() {
            this.isOpen = false
        },
    },
})