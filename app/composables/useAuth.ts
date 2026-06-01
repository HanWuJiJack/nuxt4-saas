// // composables/useAuth.ts
// export const useAuth = () => {
//   const token = useCookie('auth-token')
//   const { data: user, refresh } = useFetch('/api/user', {
//     immediate: true,
//     headers: token.value ? { Authorization: `Bearer ${token.value}` } : {}
//   })
//   return { user, isLoggedIn: computed(() => !!user.value) }
// }