import { User, Task } from '../types'

// In-memory "database" — substitua por PostgreSQL/Supabase em produção
export const db = {
  users: new Map<string, User>(),
  tasks: new Map<string, Task>(),
}
