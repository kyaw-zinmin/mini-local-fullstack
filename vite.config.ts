import { defineConfig } from "vite"
import react from "@vitejs/plugin-react"
import path from "path"
import { config } from "dotenv"

config({ path: path.resolve(__dirname, '.env')})
const CLIENT_PORT = Number(process.env.CLIENT_PORT!)
const SERVER_PORT = process.env.SERVER_PORT

console.log("Vite ports: ", {CLIENT_PORT, SERVER_PORT})

export default defineConfig({
  root: 'client',
  plugins: [react()],
  resolve: {
    alias: {
      '@/client': path.resolve(__dirname, './client/src'),
    }
  },
  build: {
    outDir: "../dist/client",
    emptyOutDir: true,
  },
  server: {
    port: CLIENT_PORT,
    strictPort: true,
    proxy: {
      '/api': `http://localhost:${SERVER_PORT}`
    }
  }
})