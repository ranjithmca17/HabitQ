import bcrypt from 'bcrypt'
import User from '../Models/user.model'
import { RegisterInput, LoginInput } from '../validators/auth.validation'
import { generateAccessToken, generateRefreshToken } from '../utils/token.util'

export const registerUser = async (input: RegisterInput) => {
  const existingEmail = await User.findOne({ email: input.email })
  if (existingEmail) {
    throw new Error('Email already exists')
  }

  const hashPassword = await bcrypt.hash(input.password, 12)

  const user = await User.create({
    name: input.name,
    email: input.email,
    password: hashPassword,
  })
  return {
    id: user._id,
    name: user.name,
    email: user.email,
    createdAt: user.createdAt,
  }
}

export const loginUser = async (input: LoginInput) => {
  const user = await User.findOne({
    email: input.email,
  }).select('+password')

  if (!user) {
    throw new Error('INVALID_CREDENTIALS')
  }

  if (!user.isActive) {
    throw new Error('ACCOUNT_INACTIVE')
  }
  const isPasswordValid = await bcrypt.compare(input.password, user.password)
  if (!isPasswordValid) {
    throw new Error('INVALID_CREDENTIALS')
  }

  const accessToken = generateAccessToken(user._id.toString())
  const refreshToken = generateRefreshToken(user._id.toString())

  return {
    accessToken,
    refreshToken,
    user: {
      id: user._id.toString(),
      name: user.name,
      email: user.email,
      createdAt: user.createdAt,
    },
  }
}
