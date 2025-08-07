import { createApp } from 'vue'
import { createPinia } from 'pinia'

import App from './App.vue'
import router from './router'

const app = createApp(App)

app.use(createPinia())

router.beforeEach((to, from, next) => {
  const defaultTitle = '遊戲'
  document.title = (to.meta.title as string) || defaultTitle
  next()
})
app.use(router)
// router.push({ path: "map", query: { map: mapPics[1] } })

app.mount('#app')
