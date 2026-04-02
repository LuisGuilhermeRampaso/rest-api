import { z } from 'zod'

export const createTaskSchema = z.object({
  title: z.string().min(1, 'Título obrigatório').max(200),
  description: z.string().max(1000).optional().default(''),
  status: z.enum(['pending', 'in_progress', 'done']).optional().default('pending'),
  priority: z.enum(['low', 'medium', 'high']).optional().default('medium'),
})

export const updateTaskSchema = createTaskSchema.partial()

export type CreateTaskInput = z.infer<typeof createTaskSchema>
export type UpdateTaskInput = z.infer<typeof updateTaskSchema>
