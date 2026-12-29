import mongoose from 'mongoose'

const connectDatabase = async (): Promise<void> => {
  try {
    if (!process.env.MONGO_URI) {
      throw new Error('MONGO_URI is not defined')
    }
    await mongoose.connect(process.env.MONGO_URI)
    console.log('Database connected successfully')
  } catch (error) {
    console.error('Database connection failed:', error)
    process.exit(1)
  }
}

export default connectDatabase
