import { z } from 'zod'

const taskFields = z.object({
  title: z.string().min(1, 'Título obrigatório').max(200),
  description: z.string().max(1000),
  status: z.enum(['pending', 'in_progress', 'done']),
  priority: z.enum(['low', 'medium', 'high']),
})

export const createTaskSchema = taskFields.extend({
  description: taskFields.shape.description.default(''),
  status: taskFields.shape.status.default('pending'),
  priority: taskFields.shape.priority.default('medium'),
})

// Sem valores padrão: um PATCH não pode alterar os campos que não foram enviados.
export const updateTaskSchema = taskFields.partial()

export type CreateTaskInput = z.infer<typeof createTaskSchema>
export type UpdateTaskInput = z.infer<typeof updateTaskSchema>
