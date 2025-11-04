import "reflect-metadata"
import { Hono } from 'hono'
import { DB, initDb } from './db'
import { serve } from '@hono/node-server'

// 假設這是一個需要 async 的初始化
async function initApp() {
  console.log('🔧 初始化中...')
  await initDb()
  if (!DB) {
    throw Error('資料庫初始化失敗')
  }
  console.log('✅ 初始化完成')

  const app = new Hono()

  app.get('/', (c) => c.text('Hello Hono!'))

  return app
}

// 啟動伺服器
initApp().then((app) => {
  serve({
    fetch: app.fetch,
    port: 3000,
  })
  console.log('🚀 伺服器運行於 http://localhost:3000')
})
