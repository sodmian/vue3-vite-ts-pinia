import { ref } from 'vue'

type Callback = () => void | Promise<void>

export const useIsLoading = () => {
  const isLoading = ref(false)

  const runWithLoading = async (callback: Callback) => {
    isLoading.value = true

    try {
      const result = callback()

      if (result instanceof Promise) {
        await result
      }
    } finally {
      isLoading.value = false
    }
  }

  return {
    isLoading,
    runWithLoading,
  }
}
