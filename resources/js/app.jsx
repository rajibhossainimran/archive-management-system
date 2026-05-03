import { createInertiaApp } from '@inertiajs/react'
import { createRoot } from 'react-dom/client'
import '../css/app.css'

const pages = import.meta.glob('./Pages/**/*.jsx')

createInertiaApp({
  resolve: name => {
    const path = `./Pages/${name}.jsx`
    if (!pages[path]) throw new Error(`Page not found: ${name}`)
    return pages[path]()
  },
  setup({ el, App, props }) {
    createRoot(el).render(<App {...props} />)
  },
})