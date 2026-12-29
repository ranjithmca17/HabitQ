import jwt from 'jsonwebtoken'
const accessToken = process.env.ACCESS_TOKEN_SECRET
const refreshToken = process.env.REFRESH_TOKEN_SECRET

if (!accessToken) {
  throw new Error('ACCESS_TOKEN_SECRET is not defined')
}
if (!refreshToken) {
  throw new Error('REFRESH_TOKEN_SECRET is not defined')
}

export const generateAccessToken = (userId: string): string => {
  return jwt.sign({ userId }, accessToken as string, { expiresIn: '15m' })
}

export const generateRefreshToken = (userId: string): string => {
  return jwt.sign({ userId }, refreshToken as string, { expiresIn: '7d' })
}
