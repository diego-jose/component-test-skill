import { defineConfig } from '@playwright/experimental-ct-react'

export default defineConfig({
  testDir: './apps/react-webview-app/tests',
  use: {
    ctPort: 3100
  }
})
