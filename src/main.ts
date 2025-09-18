import '@/shared/assets/main.css'
import { createApp } from 'vue'
import App from './app/App.vue'
import { createPinia } from 'pinia'
import { VueQueryPlugin, QueryClient } from '@tanstack/vue-query'

const app = createApp(App)

// Pinia
const pinia = createPinia()
app.use(pinia)

// Vue Query
const queryClient = new QueryClient()
app.use(VueQueryPlugin, { queryClient })

// Монтируем
app.mount('#app')