import DefaultTheme from 'vitepress/theme'
import Layout from './Layout.vue'
import BookGrid from './components/BookGrid.vue'
import BookPage from './components/BookPage.vue'
import './custom.css'

export default {
  extends: DefaultTheme,
  Layout,
  enhanceApp({ app }) {
    app.component('BookGrid', BookGrid)
    app.component('BookPage', BookPage)
  }
}
