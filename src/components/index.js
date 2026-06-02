import { defineAsyncComponent } from 'vue'

export const componentsPlugin = {
  install(app) {
    // 懒加载注册，只有页面使用时才请求组件代码
    app.component(
      'XtxSku',
      defineAsyncComponent(() => import('./XtxSku/index.vue')),
    )
    app.component(
      'XtxView',
      defineAsyncComponent(() => import('./imageView/index.vue')),
    )
  },
}
