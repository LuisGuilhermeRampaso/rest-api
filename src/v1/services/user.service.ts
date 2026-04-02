import { db } from '../../db/inMemory'

export function getProfile(userId: string) {
  const user = db.users.get(userId)
  if (!user) return null
  return { id: user.id, name: user.name, email: user.email, createdAt: user.createdAt }
}
