import { Request, Response } from 'express'
import { registerSchema, loginSchema } from '../schemas/auth.schema'
import * as authService from '../services/auth.service'

export async function register(req: Request, res: Response): Promise<void> {
  const parsed = registerSchema.safeParse(req.body)
  if (!parsed.success) {
    res.status(400).json({ status: 'error', message: parsed.error.issues[0].message })
    return
  }

  try {
    const result = await authService.register(parsed.data)
    res.status(201).json({ status: 'success', data: result })
  } catch (err: any) {
    res.status(409).json({ status: 'error', message: err.message })
  }
}

export async function login(req: Request, res: Response): Promise<void> {
  const parsed = loginSchema.safeParse(req.body)
  if (!parsed.success) {
    res.status(400).json({ status: 'error', message: parsed.error.issues[0].message })
    return
  }

  try {
    const result = await authService.login(parsed.data)
    res.status(200).json({ status: 'success', data: result })
  } catch (err: any) {
    res.status(401).json({ status: 'error', message: err.message })
  }
}
