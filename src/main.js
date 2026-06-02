import { createApp } from 'vue'
import { createPinia } from 'pinia'

import App from './App.vue'
import router from './router'
import './styles/common.scss'

import { imgLazy } from './directives/index.js'
import { componentsPlugin } from './components/index.js'

const app = createApp(App)

app.use(createPinia())
app.use(router)
app.use(imgLazy)
app.use(componentsPlugin)
app.mount('#app')
