import 'dotenv/config'
import express from 'express'
import cors from 'cors'
import ordersRouter from './routes/orders.js'
import chatRouter from './routes/chat.js'
import menuRouter from './routes/menu.js'
import settingsRouter from './routes/settings.js'
import customersRouter from './routes/customers.js'

const app = express()
const PORT = process.env.PORT || 5000

app.use(cors({ origin: process.env.CLIENT_URL || '*' }))
app.use(express.json())

app.get('/', (req, res) => {
  res.json({ status: 'ok', service: 'cafe-website-backend' })
})

app.use('/api/orders', ordersRouter)
app.use('/api/chat', chatRouter)
app.use('/api/menu', menuRouter)
app.use('/api/settings', settingsRouter)
app.use('/api/customers', customersRouter)

app.use((err, req, res, next) => {
  if (err instanceof SyntaxError && err.status === 400 && 'body' in err) {
    return res.status(400).json({ error: 'Invalid JSON payload.' })
  }
  console.error(err)
  res.status(500).json({ error: 'Something went wrong.' })
})

app.listen(PORT, () => {
  console.log(`Cafe backend running on port ${PORT}`)
})
