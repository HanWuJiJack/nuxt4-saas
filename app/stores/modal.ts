// stores/modal.ts
import { defineStore } from 'pinia'

interface ModalOptions {
    title: string
    description: string
    buttontxt: string
    onConfirm?: () => void
    onCancel?: () => void
}
interface ShowExpiredModalOptions {
    onRelogin?: () => void;
    title?: string;
    description?: string;
    buttontxt?: string;
}


export const useModalStore = defineStore('globalModal', {
    state: () => ({
        isOpen: false,
        options: null as ModalOptions | null,
        whitelist: ['/', '/login', '/about', '/pinia', '/midauth']
    }),
    actions: {
        showExpiredModal({ onRelogin = () => { }, title, description, buttontxt }: ShowExpiredModalOptions = {}) {
            this.options = {
                buttontxt: buttontxt || '退出登录',
                title: title || '登录已过期',
                description: description || '当前登录状态已失效，请重新登录',
                onConfirm: onRelogin,
            }
            const route = useRoute()
            // console.log("route.path", route.path, !this.whitelist.includes(route.path))
            if (!this.whitelist.includes(route.path)) {
                if (route.path.indexOf("blog") == -1) { this.isOpen = true }
            }

        },
        close() {
            this.isOpen = false
            this.options = null
        },
    },
})