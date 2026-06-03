import { createApp } from 'vue'
import { createPinia } from 'pinia'
import persist from 'pinia-plugin-persistedstate'

import App from './App.vue'
import router from './router'
import './styles/common.scss'

import { imgLazy } from './directives/index.js'
import { componentsPlugin } from './components/index.js'

const app = createApp(App)
const pinia = createPinia()
pinia.use(persist)
app.use(pinia)
app.use(router)
app.use(imgLazy)
app.use(componentsPlugin)
app.mount('#app')
