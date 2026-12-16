import DefaultTheme from 'vitepress/theme'
import Layout from './Layout.vue'
import 'lxgw-wenkai-webfont/style.css'
import '@luzixu/harmonyos-sans'
import './custom.css'

export default {
  extends: DefaultTheme,
  Layout,
}
