import { createApp } from 'vue'
import './style.css'
import './styles/global-header.css'
import App from './App.vue'
import GlobalHeader from './components/header/GlobalHeader.vue'

let app = null
let headerApp = null

window.QuantumbergProjectManagementDashboard = {
  mount(element) {
    if (!element) {
      throw new Error('Project Management Dashboard root element not found')
    }

    if (app) {
      app.unmount()
      app = null
    }

    app = createApp(App)
    app.mount(element)
  },

  unmount() {
    if (app) {
      app.unmount()
      app = null
    }
  },

  mountHeader(element) {
    if (!element) {
      throw new Error('Project Management Dashboard header root element not found')
    }

    if (headerApp) {
      headerApp.unmount()
      headerApp = null
    }

    headerApp = createApp(GlobalHeader, {
      apiNamespace: 'quantumberg_project_management_dashboard.api',
    })
    headerApp.mount(element)
  },

  unmountHeader() {
    if (headerApp) {
      headerApp.unmount()
      headerApp = null
    }
  },
}

// Keep the dashboard working with the standalone Vite development page.
const devRoot = document.getElementById('app')

if (devRoot) {
  window.QuantumbergProjectManagementDashboard.mount(devRoot)
}
