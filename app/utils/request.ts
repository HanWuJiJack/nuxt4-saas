// utils/request.ts
import { eventBus, toastBus, modalBus } from './eventBus'
type HttpMethod =
    | 'get'
    | 'post'
    | 'put'
    | 'delete'
    | 'patch'

interface RequestOptions<T = any> {
    url: string
    method?: HttpMethod
    body?: T
    query?: Record<string, any>
    headers?: Record<string, string>
    showError?: boolean
}

export const base = $fetch.create({
    baseURL: '',

    async onRequest({ options }) {
        if (process.client) {
            let loading = useGlobalLoadingStore()
            loading.start()
        }
        const token = useCookie('token').value

        options.headers = {
            ...options.headers,
            ...(token ? { Authorization: `Bearer ${token}` } : {})
        }
    },

    async onResponse({ response }) {
        const data = response._data
        if (process.client) {
            let loading = useGlobalLoadingStore()
            setTimeout(() => { loading.done() }, 1000)
            if (data?.code !== 200) {
                if (data.code === 401) {
                    eventBus.emit('token-expired')
                    return Promise.reject(data)
                }

                toastBus.error(data?.msg || '请求失败')
                return Promise.reject(data)
            }
        }
        // 2. 新增：SSR 服务端 HTTP 状态码异常处理（比如 404, 500 真正的网络/网关错误）
        if (process.server) {
            if (data?.code !== 200) {
                throw showError({
                    statusCode: data?.code || 500,
                    statusMessage: data?.msg || 'SSR 后端接口网络异常',
                    fatal: true
                })
            }
        }

        return data.data ?? data
    },

    async onResponseError({ response }) {
        const msg = response?._data?.msg
        if (process.client) {
            switch (response.status) {
                case 401:
                    toastBus.warning('登录失效', '请重新登录')
                    eventBus.emit('token-expired')
                    break
                case 403:
                    toastBus.warning('无权限', '禁止访问')
                    break
                case 500:
                    toastBus.error('服务器错误', '请稍后重试')
                    break
                default:
                    toastBus.error(msg || '网络异常')
            }
            let loading = useGlobalLoadingStore()
            setTimeout(() => { loading.done() }, 1000)
        }
        // 2. 新增：SSR 服务端 HTTP 状态码异常处理（比如 404, 500 真正的网络/网关错误）
        if (process.server) {
            if (response.status === 401) {
                return navigateTo('/login')
            } else {
                throw showError({
                    statusCode: response.status || 500,
                    statusMessage: msg || 'SSR 后端接口网络异常',
                    fatal: true
                })
            }
        }
        return Promise.reject(response?._data || response)
    }
})


export const request = async <T = any>(options: RequestOptions): Promise<T> => {
    const {
        url,
        method = 'GET',
        body,
        query,
        headers,
        showError = true
    } = options

    try {
        return await base(url, {
            method,
            body,
            query,
            headers
        })
    } catch (err: any) {
        return Promise.reject(err)
    }
}