import { defineStore } from 'pinia'

export interface Toast {
  id: number
  message: string
  duration: number
  timeoutId?: ReturnType<typeof setTimeout>
}

interface ToastState {
  toasts: Toast[]
  nextId: number
}

export const useToastStore = defineStore({
  id: 'toast',

  state: (): ToastState => ({
    toasts: [],
    nextId: 0,
  }),

  actions: {
    add(message: string, duration: number = 1500) {
      const existingToast = this.toasts.find(t => t.message === message)
      if (existingToast) {
        if (existingToast.timeoutId) {
          clearTimeout(existingToast.timeoutId)
        }
        existingToast.timeoutId = setTimeout(() => {
          this.remove(existingToast.id)
        }, duration)
        return existingToast.id
      }

      const id = this.nextId++
      const timeoutId = setTimeout(() => {
        this.remove(id)
      }, duration)

      const toast: Toast = {
        id,
        message,
        duration,
        timeoutId,
      }
      this.toasts.push(toast)

      return id
    },

    remove(id: number) {
      const index = this.toasts.findIndex(t => t.id === id)
      if (index > -1) {
        const toast = this.toasts[index]
        if (toast.timeoutId) {
          clearTimeout(toast.timeoutId)
        }
        this.toasts.splice(index, 1)
      }
    },

    clear() {
      this.toasts.forEach(toast => {
        if (toast.timeoutId) {
          clearTimeout(toast.timeoutId)
        }
      })
      this.toasts = []
    },
  },
})
