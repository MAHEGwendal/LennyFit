import { createSSRApp } from 'vue'
import { renderToString } from 'vue/server-renderer'
import App from './App.vue'
import router from './router'

export const routes = router.getRoutes()

export async function render(path) {
  await router.push(path)
  return renderToString(createSSRApp(App).use(router))
}
