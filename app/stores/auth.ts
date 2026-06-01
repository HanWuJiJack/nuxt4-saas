import { defineStore } from 'pinia'
import { getUserInfo, setcookie, logout } from "~/service/login"
export const useAuthStore = defineStore('auth', {
    state: () => ({
        userInfo: {},
        permissions: [],
        post: [],
        roles: []
    }),
    actions: {
        async fetchUser() {
            try {
                const userInfo = await getUserInfo()
                this.userInfo = userInfo.user
                this.permissions = userInfo.permissions
                this.post = userInfo.post
                this.roles = userInfo.roles
                // console.log("userInfo", userInfo)
                await navigateTo('/auth', {
                    replace: true
                })
            } catch (error) {

            }
        },
        async loginOut() {
            await logout()
            await setcookie({ key: "token", value: "" })
            this.userInfo = {}
            this.permissions = []
            this.post = []
            this.roles = []

            await navigateTo('/', {
                replace: true
            })
        },
    },
    getters: {
        name: (state) => {
            return state.userInfo
        }
    }
})