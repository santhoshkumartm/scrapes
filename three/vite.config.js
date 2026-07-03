import { defineConfig } from 'vite'
import glsl from 'vite-plugin-glsl'
import restart from 'vite-plugin-restart'

export default defineConfig({
  plugins: [
    restart({ restart: [ 'public/**' ] }), // Adjust path if needed
    glsl()
  ]
})