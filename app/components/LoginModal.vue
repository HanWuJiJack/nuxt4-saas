<script setup lang="ts">
import { getCodeImg, loginApi, setcookie } from '~/service/login'
import { object, z } from 'zod'

const modal = useLoginModalStore()
const userStore = useAuthStore()

const loading = ref(false)
const showPassword = ref(false)

const codeUrl = ref('')
const uuid = ref('')

const form = reactive({
  username: '',
  password: '',
  code: ''
})

const schema = z.object({
  username: z.string().min(1, '请输入工号'),
  password: z.string().min(1, '请输入密码'),
  code: z.string().min(1, '请输入验证码')
})

const getCode = async () => {
  const res = await getCodeImg()
  codeUrl.value = res.img
  uuid.value = res.uuid
}

watch(() => modal.isOpen, (v) => {
  if (v) getCode()
})

const login = async () => {
  try {
    loading.value = true

    const res = await loginApi({
      ...form,
      uuid: uuid.value
    })

    await setcookie({ key: 'token', value: res.token })
    await userStore.fetchUser()

    modal.close()

    Object.assign(form, {
      username: '',
      password: '',
      code: ''
    })
  } catch (e) {
    getCode()
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <UModal v-model:open="modal.isOpen" :dismissible="false" :overlay="true" portal="body">
    <template #body>
      <!-- 背景卡片 -->
      <div class="flex items-center justify-center p-2">

        <div class="w-full max-w-md rounded-2xl border border-white/10
                 bg-white/80 dark:bg-neutral-900/80 backdrop-blur-xl
                 shadow-2xl p-6 transition-all">

          <!-- title -->
          <div class="text-center mb-6">
            <h2 class="text-2xl font-bold tracking-tight">
              登录系统
            </h2>
            <p class="text-sm text-gray-500 mt-1">
              Welcome back, please sign in
            </p>
          </div>

          <UForm :schema="schema" :state="form" @submit="login" class="space-y-4">

            <!-- username -->
            <UFormField name="username">
              <UInput v-model="form.username" placeholder="工号" icon="i-lucide-user" size="xl" class="rounded-xl" />
            </UFormField>

            <!-- password -->
            <UFormField name="password">
              <UInput v-model="form.password" :type="showPassword ? 'text' : 'password'" placeholder="密码"
                icon="i-lucide-lock" size="xl" class="rounded-xl">
                <template #trailing>
                  <UButton size="xs" variant="ghost" :icon="showPassword ? 'i-lucide-eye-off' : 'i-lucide-eye'"
                    @click="showPassword = !showPassword" />
                </template>
              </UInput>
            </UFormField>

            <!-- captcha -->
            <div class="flex gap-3 items-center">
              <UFormField name="code" class="flex-1">
                <UInput v-model="form.code" placeholder="验证码" icon="i-lucide-shield" size="xl" class="rounded-xl" />
              </UFormField>

              <img :src="codeUrl" class="h-12 w-[110px] rounded-xl border border-gray-200 dark:border-neutral-700
                       cursor-pointer hover:opacity-80 transition" @click="getCode" />
            </div>

            <!-- button -->
            <UButton type="submit" block size="xl" :loading="loading" class="rounded-xl font-semibold
                     bg-gradient-to-r from-blue-500 to-indigo-500
                     hover:from-blue-600 hover:to-indigo-600
                     shadow-md hover:shadow-lg transition">
              登录
            </UButton>

          </UForm>
        </div>
      </div>
    </template>
  </UModal>
</template>