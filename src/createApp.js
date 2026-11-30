import { createSSRApp } from 'vue'
import App from './App.vue'
import { createAppRouter } from './router'
import { reveal } from './directives/reveal'
import './styles/global.css'

export function createWebVizijaApp(history) {
  const app = createSSRApp(App)
  const router = createAppRouter(history)
  app.use(router)
  app.directive('reveal', reveal)
  return { app, router }
}
