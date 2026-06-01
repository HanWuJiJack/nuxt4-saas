// stores/eGlobalLoading.ts
import { defineStore } from 'pinia'
export const useGlobalLoadingStore = defineStore('globalLoading', {
    state: () => ({
        count: 0,
        isLoading: false
    }),
    actions: {
        start() {
            this.count += 1
            this.isLoading = true

        },

        done() {
            this.count -= 1
            if (this.count < 0) this.count = 0
            if (this.count == 0) this.isLoading = false
        }
    },
})