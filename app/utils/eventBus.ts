type ToastPayload = {
  title: string
  description?: string
  color?: 'success' | 'error' | 'warning' | 'info'
}

type ModalPayload = {
  title: string
  description: string
  onConfirm: () => void
  buttonText?: string
}

class EventBus {
  private events: Record<string, Function[]> = {}

  on(event: string, callback: Function) {
    if (!this.events[event]) this.events[event] = []
    this.events[event].push(callback)
  }

  emit(event: string, data?: any) {
    this.events[event]?.forEach(cb => cb(data))
  }

  off(event: string, callback?: Function) {
    if (!callback) delete this.events[event]
    else {
      const callbacks = this.events[event]
      if (callbacks) {
        const index = callbacks.indexOf(callback)
        if (index !== -1) callbacks.splice(index, 1)
      }
    }
  }
}

export const eventBus = new EventBus()

// 导出一个简化的 toast 触发器，供任何地方使用
export const toastBus = {
  success: (title: string, description?: string) =>
    eventBus.emit('toast', { title, description, color: 'success' }),
  error: (title: string, description?: string) =>
    eventBus.emit('toast', { title, description, color: 'error' }),
  warning: (title: string, description?: string) =>
    eventBus.emit('toast', { title, description, color: 'warning' }),
  info: (title: string, description?: string) =>
    eventBus.emit('toast', { title, description, color: 'info' })
}

// 导出一个 modal 触发器
export const modalBus = {
  showExpired: (onRelogin: () => void, title?: string, description?: string, buttonText?: string) =>
    eventBus.emit('modal:expired', { onRelogin, title, description, buttonText })
}