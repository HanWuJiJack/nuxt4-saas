// // composables/usePermission.ts
// export const usePermission = () => {
//   const { user } = useAuth()          // 这个 useAuth 也需要同构
//   const hasPermission = (perm: string) => {
//     return user.value?.permissions?.includes(perm) ?? false
//   }
//   return { hasPermission }
// }