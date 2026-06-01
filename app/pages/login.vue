<script setup lang="ts">
import { getCodeImg, loginApi, setcookie } from '~/service/login'

// type CaptchaResponse = {
//   img: string
//   uuid: string
// }
// const { data, status, error, refresh, clear } = useFetch<CaptchaResponse>('/proxy/captchaImage', {
//     method: "GET"
// })

// codeUrl.value = data.img
// uuid.value = data.uuid
// definePageMeta({
//     layout: false
// })
definePageMeta({
    layout: false
})
import { z } from 'zod'

const schema = z.object({
    username: z.string().min(1, '请输入工号'),
    password: z.string().min(1, '请输入密码'),
    code: z.string().min(1, '请输入验证码')
})
const userStore = useAuthStore()
const loading = ref(false)

const codeUrl = ref('')
const uuid = ref('')

const showPassword = ref(false)

const form = reactive({
    username: '',
    password: '',
    code: '',
    rememberMe: false
})

const toast = useToast()


const getCode = async () => {
    const res = await getCodeImg()
    // console.log("res", res)
    codeUrl.value = res.img
    uuid.value = res.uuid
}

onMounted(() => {
    getCode()
})

const login = async () => {
    // if (!form.username) {
    //     return toast.add({
    //         title: '请输入工号',
    //         color: 'error'
    //     })
    // }

    // if (!form.password) {
    //     return toast.add({
    //         title: '请输入密码',
    //         color: 'error'
    //     })
    // }

    // if (!form.code) {
    //     return toast.add({
    //         title: '请输入验证码',
    //         color: 'error'
    //     })
    // }

    try {
        loading.value = true
        const tokenInfo = await loginApi({
            ...form,
            uuid: uuid.value
        })
        // console.log(tokenInfo)
        await setcookie({ key: "token", value: tokenInfo.token })
        await userStore.fetchUser()

    } catch (e: any) {
        getCode()
    } finally {
        loading.value = false
    }
}
</script>


<template>
    <div class="min-h-screen  flex items-center justify-center relative p-6">
        <div
            class="w-full max-w-[1100px] min-h-[620px] bg-white rounded-3xl overflow-hidden shadow-[0_20px_60px_rgba(15,23,42,0.12)] flex">

            <!-- 左侧 -->
            <div class="hidden md:flex flex-1 relative bg-gradient-to-br from-[#0f2744] to-[#16385d] overflow-hidden">

                <!-- 背景装饰 -->
                <div class="absolute w-[420px] h-[420px] rounded-full bg-white/5 -top-32 -left-32">
                </div>

                <div class="absolute w-[300px] h-[300px] rounded-full bg-white/5 bottom-[-80px] right-[-80px]">
                </div>

                <div class="relative z-10 flex flex-col justify-end h-full p-14 text-white">

                    <!-- LOGO -->
                    <!-- <img src="/image/logo.png" class="w-[180px] mb-10"> -->

                    <div class="space-y-4">
                        <h1 class="text-5xl font-bold tracking-wide">
                            用户后台登录
                        </h1>

                        <p class="text-lg text-white/70 leading-8 max-w-[360px]">
                            Welcome back, please login to your account system.
                        </p>
                    </div>
                </div>
            </div>

            <!-- 右侧 -->
            <div class="w-full md:w-[460px] px-8 md:px-14 py-12 flex items-center">

                <div class="w-full">

                    <div class="mb-10">
                        <h2 class="text-4xl font-bold text-[#144e8b]">
                            登录系统
                        </h2>

                        <p class="text-gray-400 mt-3">
                            Login to access your account
                        </p>
                    </div>

                    <UForm :schema="schema" :state="form" class="space-y-6" @submit="login">

                        <!-- 工号 -->
                        <UFormField name="username">
                            <UInput v-model="form.username" placeholder="请输入工号" size="xl" icon="i-lucide-user"
                                class="w-full" />
                        </UFormField>

                        <!-- 密码 -->
                        <UFormField name="password">
                            <UInput v-model="form.password" :type="showPassword ? 'text' : 'password'"
                                placeholder="请输入密码" size="xl" icon="i-lucide-lock" class="w-full">
                                <template #trailing>
                                    <UButton color="neutral" variant="link" size="xs"
                                        :icon="showPassword ? 'i-lucide-eye-off' : 'i-lucide-eye'"
                                        @click="showPassword = !showPassword" />
                                </template>
                            </UInput>
                        </UFormField>

                        <!-- 验证码 -->
                        <div class="flex items-center gap-3">

                            <UFormField name="code" class="flex-1">
                                <UInput v-model="form.code" placeholder="请输入验证码" size="xl" icon="i-lucide-shield-check"
                                    class="w-full" />
                            </UFormField>

                            <img :src="codeUrl"
                                class="w-[120px] h-12 rounded-lg border border-gray-200 cursor-pointer object-cover shrink-0 hover:opacity-80 transition"
                                @click="getCode">
                        </div>

                        <!-- 记住密码 -->
                        <div class="flex items-center justify-between">

                            <!-- <UCheckbox v-model="form.rememberMe" label="记住密码" /> -->

                            <button type="button" class="text-sm text-primary hover:underline">
                                忘记密码？
                            </button>

                        </div>

                        <!-- 登录按钮 -->
                        <UButton type="submit" block size="xl" :loading="loading"
                            class="justify-center h-12 text-base font-semibold rounded-xl">
                            立即登录
                        </UButton>

                    </UForm>

                </div>

            </div>

        </div>

        <!-- footer -->
        <div class="absolute bottom-5 text-center text-xs text-gray-400 leading-6">

            <div>
                版权所有 © 上海派普诺管道检测科技发展有限公司
            </div>

            <a href="https://beian.miit.gov.cn/" target="_blank" class="hover:text-primary transition">
                沪ICP备15011452号-2
            </a>

        </div>

    </div>
</template>
