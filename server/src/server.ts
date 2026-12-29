import 'dotenv/config'
import app from './app'
import connectDatabase from './config/database'

const PORT = process.env.PORT || 3000

const startServer = async (): Promise<void> => {
  try {
    await connectDatabase()
    app.listen(PORT, () => {
      console.log(`Server is running on port ${PORT}`)
    })
  } catch (error) {
    console.error('Failed to start the server:', error)
    process.exit(1)
  }
}

void startServer()
