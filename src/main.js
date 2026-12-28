import './assets/main.css'

import { createApp, createSSRApp } from 'vue'
import App from './App.vue'
import router from './router'

const app = import.meta.env.DEV ? createApp(App) : createSSRApp(App)

router.afterEach((to) => {
  document.title = to.meta.title
})

app.use(router)

router.isReady().then(() => app.mount('#app'))
