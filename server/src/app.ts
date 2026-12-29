import express from 'express'
import authRoutes from './routes/auth.routes'

const app = express()

app.use(express.json())

app.get('/', (req, res) => {
  res.send('Hello World!')
})
app.use('/api/auth', authRoutes)

app.get('/api/health', (req, res) => {
  res.json({ status: 'HabitQ is healthy' })
})

export default app
