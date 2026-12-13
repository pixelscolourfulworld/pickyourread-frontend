import './assets/main.css'

import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import { AllCommunityModule, ModuleRegistry } from 'ag-grid-community'
import Vueform from '@vueform/vueform'
import vueformConfig from './../vueform.config.ts'

ModuleRegistry.registerModules([AllCommunityModule])

const app = createApp(App)

app.use(router)
app.use(Vueform, vueformConfig)

app.mount('#app')
