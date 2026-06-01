import { request } from '~/utils/request'


interface CodeImg {
  captchaOnOff: boolean
  code: number
  img: string
  msg: string
  uuid: string
}

// 获取验证码
export function getCodeImg(): Promise<CodeImg> {
  return request({
    url: '/proxy/captchaImage',
    method: 'get',
  })
}


interface LoginParams {
  username: string;
  password: string;
  code: string
  uuid: string
  rememberMe?: boolean
}
// 登录
export function loginApi(data: LoginParams): Promise<{ token: string }> {
  return request({
    url: '/proxy/login',
    method: 'post',
    body: data
  })
}


interface Setcookie {
  key: string
  value: string
}

// 设置 cookie
export function setcookie(data: Setcookie): Promise<{ code: number }> {
  return request({
    url: '/api/nuxt/setcookie',
    method: 'post',
    body: data
  })
}

// 获取个人信息
export function getUserInfo(): Promise<{ code: number, msg: string, permissions: any, post: any, roles: any, user: any }> {
  return request({
    url: '/proxy/getInfo',
    method: 'get',
  })
}

// 退出方法
export function logout() {
  return request({
    url: '/proxy/logout',
    method: 'post'
  })
}
