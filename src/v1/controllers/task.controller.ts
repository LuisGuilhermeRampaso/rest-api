import { Request, Response } from 'express'
import { createTaskSchema, updateTaskSchema } from '../schemas/task.schema'
import * as taskService from '../services/task.service'

export function getAll(req: Request, res: Response): void {
  const tasks = taskService.getAll(req.user!.userId)
  res.json({ status: 'success', data: tasks, total: tasks.length })
}

export function getById(req: Request, res: Response): void {
  const task = taskService.getById(req.params.id as string, req.user!.userId)
  if (!task) {
    res.status(404).json({ status: 'error', message: 'Tarefa não encontrada' })
    return
  }
  res.json({ status: 'success', data: task })
}

export function create(req: Request, res: Response): void {
  const parsed = createTaskSchema.safeParse(req.body)
  if (!parsed.success) {
    res.status(400).json({ status: 'error', message: parsed.error.issues[0].message })
    return
  }
  const task = taskService.create(req.user!.userId, parsed.data)
  res.status(201).json({ status: 'success', data: task })
}

export function update(req: Request, res: Response): void {
  const parsed = updateTaskSchema.safeParse(req.body)
  if (!parsed.success) {
    res.status(400).json({ status: 'error', message: parsed.error.issues[0].message })
    return
  }
  const task = taskService.update(req.params.id as string, req.user!.userId, parsed.data)
  if (!task) {
    res.status(404).json({ status: 'error', message: 'Tarefa não encontrada' })
    return
  }
  res.json({ status: 'success', data: task })
}

export function remove(req: Request, res: Response): void {
  const deleted = taskService.remove(req.params.id as string, req.user!.userId)
  if (!deleted) {
    res.status(404).json({ status: 'error', message: 'Tarefa não encontrada' })
    return
  }
  res.status(204).send()
}
