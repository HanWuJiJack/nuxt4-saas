export default defineEventHandler(async (event) => {

  const appInfo = useRuntimeConfig()
  const body = await readBody(event)
  const ProEnv = appInfo.env == "pro"
  console.log(ProEnv, appInfo.env)
  setCookie(event, body.key, body.value, {
    secure: ProEnv ? true : false,
    sameSite: 'strict',       // 从 lax 改为 strict
    path: '/',
    domain: ProEnv ? appInfo.apiBase : undefined,        // 不设置 domain，默认仅当前域名，不包括子域名
    maxAge: 60 * 60 * 24,     // 明确设置过期时间（秒），例如 1 天
  })
  return { code: 200 }
})