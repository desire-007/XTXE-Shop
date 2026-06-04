import { ref, onUnmounted, computed } from 'vue'
import router from '@/router'
import dayjs from 'dayjs'

export const useCountDown = () => {
  const time = ref(0)
  let timer = null
  const formatTime = computed(() => dayjs.unix(time.value).format('mm分ss秒'))
  const start = (currentTime) => {
    time.value = currentTime
    timer = setInterval(() => {
      time.value--
      if (time.value === 0) {
        clearInterval(timer)
        timer = null
        router.push('/')
      }
    }, 1000)
  }
  onUnmounted(() => {
    if (timer) clearInterval(timer)
  })
  return {
    formatTime,
    start,
  }
}
