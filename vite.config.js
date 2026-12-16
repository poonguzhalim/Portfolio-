import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { viteSingleFile } from 'vite-plugin-singlefile'
// Relative base ('./') lets the build work on GitHub Pages under /<repo-name>/ and on any static host.
export default defineConfig(({ mode }) => ({
  base: mode === 'single' ? '/' : './',
  plugins: mode === 'single' ? [react(), viteSingleFile()] : [react()],
}))
