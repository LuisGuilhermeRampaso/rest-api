import bcrypt from 'bcryptjs'
import { v4 as uuidv4 } from 'uuid'
import { db } from '../../db/inMemory'
import { generateToken } from '../../middlewares/auth'
import { RegisterInput, LoginInput } from '../schemas/auth.schema'

export async function register(input: RegisterInput) {
  const exists = [...db.users.values()].find(u => u.email === input.email)
  if (exists) throw new Error('E-mail já cadastrado')

  const hashed = await bcrypt.hash(input.password, 10)
  const user = {
    id: uuidv4(),
    name: input.name,
    email: input.email,
    password: hashed,
    createdAt: new Date().toISOString(),
  }

  db.users.set(user.id, user)
  const token = generateToken({ userId: user.id, email: user.email })

  return {
    user: { id: user.id, name: user.name, email: user.email, createdAt: user.createdAt },
    token,
  }
}

export async function login(input: LoginInput) {
  const user = [...db.users.values()].find(u => u.email === input.email)
  if (!user) throw new Error('Credenciais inválidas')

  const valid = await bcrypt.compare(input.password, user.password)
  if (!valid) throw new Error('Credenciais inválidas')

  const token = generateToken({ userId: user.id, email: user.email })
  return {
    user: { id: user.id, name: user.name, email: user.email, createdAt: user.createdAt },
    token,
  }
}
