import * as lodash from 'lodash-es'

export default defineNuxtPlugin(() => {
  return {
    provide: {
      lodash
    }
  }
})