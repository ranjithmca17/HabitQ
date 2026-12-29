import type { Request, Response } from 'express'
import { registerUser, loginUser } from '../services/auth.service'
import { registerSchema, loginSchema } from '../validators/auth.validation'

export const register = async (req: Request, res: Response) => {
  const validation = registerSchema.safeParse(req.body)

  if (!validation.success) {
    return res.status(400).json({
      success: false,
      message: 'Validation failed',
      errors: validation.error.issues.map((issue) => ({
        field: issue.path.join('.'),
        message: issue.message,
      })),
    })
  }
  try {
    const user = await registerUser(validation.data)
    return res.status(201).json({
      success: true,
      message: 'Registration successful',
      data: user,
    })
  } catch (error) {
    if (error instanceof Error && error.message === 'Email already exists') {
      return res.status(400).json({
        success: false,
        message: error.message,
      })
    }
    return res.status(500).json({
      success: false,
      message: 'Internal server error',
    })
  }
}

export const login = async (req: Request, res: Response) => {
  const validation = loginSchema.safeParse(req.body)

  if (!validation.success) {
    return res.status(400).json({
      success: false,
      message: 'Validation failed',
      errors: validation.error.issues,
    })
  }
  try {
    const result = await loginUser(validation.data)
    return res.status(200).json({
      success: true,
      message: 'Login successful',
      data: {
        user: result.user,
        accessToken: result.accessToken,
        refreshToken: result.refreshToken,
      },
    })
  } catch (error) {
    console.error('LOGIN CONTROLLER ERROR:', error)
    if (error instanceof Error && error.message === 'Invalid email or password') {
      return res.status(400).json({
        success: false,
        message: error.message,
      })
    }
    return res.status(500).json({
      success: false,
      message: 'Internal server error',
    })
  }
}
