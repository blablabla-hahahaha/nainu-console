import './assets/main.css'

import { createApp } from 'vue'
import { createPinia } from 'pinia'
import lazy_use from "@/core/lazy_use";

import App from './App.vue'
import router from './router'

const app = createApp(App)

app.use(createPinia())
app.use(router)
lazy_use(app)

app.mount('#app')
