import { ref, onUnmounted } from 'vue'

export const useCountdownTimer = (initialDuration = 0) => {
  const time = ref(initialDuration)
  const isRunning = ref(false)
  let interval: ReturnType<typeof setInterval> | null = null

  const start = (duration?: number) => {
    time.value = duration !== undefined ? duration : time.value

    if (!isRunning.value && time.value > 0) {
      isRunning.value = true
      interval = setInterval(() => {
        if (time.value > 0) {
          time.value -= 1
        } else {
          stop()
        }
      }, 1000)
    }
  }

  const stop = () => {
    if (isRunning.value) {
      if (interval) {
        clearInterval(interval)
      }
      isRunning.value = false
    }
  }

  const reset = () => {
    stop()
    time.value = initialDuration
  }

  onUnmounted(() => {
    stop()
  })

  return {
    time,
    isRunning,
    start,
    stop,
    reset,
  }
}
