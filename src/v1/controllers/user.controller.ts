import { Request, Response } from 'express'
import * as userService from '../services/user.service'

export function getProfile(req: Request, res: Response): void {
  const user = userService.getProfile(req.user!.userId)
  if (!user) {
    res.status(404).json({ status: 'error', message: 'Usuário não encontrado' })
    return
  }
  res.json({ status: 'success', data: user })
}
