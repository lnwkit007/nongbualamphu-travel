import { createApp } from 'vue'
import { createPinia } from 'pinia'

import router from './router/index'

// import view
import App from './App.vue'

// import style
import './style.css'
import 'primeicons/primeicons.css'

const pinia = createPinia()
const app = createApp(App)

app.use(pinia)
app.use(router)
app.mount('#app')
