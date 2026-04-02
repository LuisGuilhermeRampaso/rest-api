import { v4 as uuidv4 } from 'uuid'
import { db } from '../../db/inMemory'
import { CreateTaskInput, UpdateTaskInput } from '../schemas/task.schema'

export function getAll(userId: string) {
  return [...db.tasks.values()].filter(t => t.userId === userId)
}

export function getById(id: string, userId: string) {
  const task = db.tasks.get(id)
  if (!task || task.userId !== userId) return null
  return task
}

export function create(userId: string, input: CreateTaskInput) {
  const task = {
    id: uuidv4(),
    userId,
    title: input.title,
    description: input.description ?? '',
    status: input.status ?? 'pending',
    priority: input.priority ?? 'medium',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  }
  db.tasks.set(task.id, task)
  return task
}

export function update(id: string, userId: string, input: UpdateTaskInput) {
  const task = db.tasks.get(id)
  if (!task || task.userId !== userId) return null

  const updated = { ...task, ...input, updatedAt: new Date().toISOString() }
  db.tasks.set(id, updated)
  return updated
}

export function remove(id: string, userId: string): boolean {
  const task = db.tasks.get(id)
  if (!task || task.userId !== userId) return false
  db.tasks.delete(id)
  return true
}
