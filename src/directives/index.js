import { useIntersectionObserver } from '@vueuse/core'

export const imgLazy = {
  install(app) {
    app.directive('img-lazy', {
      mounted(el, binding) {
        // console.log(el, binding.value)
        const { stop } = useIntersectionObserver(el, ([entry]) => {
          // console.log(entry.isIntersecting)
          if (entry.isIntersecting) {
            console.log('进入视口')
            el.src = binding.value
            stop()
          }
        })
      },
    })
  },
}
