import { Router } from 'express'
import { getAll, getById, create, update, remove } from '../controllers/task.controller'
import { authenticate } from '../../middlewares/auth'

const router = Router()

/**
 * @swagger
 * /api/v1/tasks:
 *   get:
 *     tags: [Tasks]
 *     summary: Listar todas as tarefas do usuário autenticado
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Lista de tarefas
 *         content:
 *           application/json:
 *             example:
 *               status: success
 *               data:
 *                 - id: "t1b2c3d4-e5f6-7890-abcd-ef1234567890"
 *                   userId: "a1b2c3d4-e5f6-7890-abcd-ef1234567890"
 *                   title: "Implementar autenticação JWT"
 *                   description: "Adicionar middleware de autenticação na API"
 *                   status: "in_progress"
 *                   createdAt: "2025-04-02T12:00:00.000Z"
 *                   updatedAt: "2025-04-02T14:00:00.000Z"
 *               total: 1
 *       401:
 *         description: Token inválido ou ausente
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 */
router.get('/', authenticate, getAll)

/**
 * @swagger
 * /api/v1/tasks/{id}:
 *   get:
 *     tags: [Tasks]
 *     summary: Buscar tarefa por ID
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: UUID da tarefa
 *     responses:
 *       200:
 *         description: Tarefa encontrada
 *         content:
 *           application/json:
 *             example:
 *               status: success
 *               data:
 *                 id: "t1b2c3d4-e5f6-7890-abcd-ef1234567890"
 *                 userId: "a1b2c3d4-e5f6-7890-abcd-ef1234567890"
 *                 title: "Implementar autenticação JWT"
 *                 description: "Adicionar middleware de autenticação na API"
 *                 status: "in_progress"
 *                 createdAt: "2025-04-02T12:00:00.000Z"
 *                 updatedAt: "2025-04-02T14:00:00.000Z"
 *       404:
 *         description: Tarefa não encontrada
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 */
router.get('/:id', authenticate, getById)

/**
 * @swagger
 * /api/v1/tasks:
 *   post:
 *     tags: [Tasks]
 *     summary: Criar nova tarefa
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [title]
 *             properties:
 *               title:
 *                 type: string
 *                 example: "Implementar autenticação JWT"
 *               description:
 *                 type: string
 *                 example: "Adicionar middleware de autenticação na API"
 *               status:
 *                 type: string
 *                 enum: [pending, in_progress, done]
 *                 example: "pending"
 *     responses:
 *       201:
 *         description: Tarefa criada com sucesso
 *         content:
 *           application/json:
 *             example:
 *               status: success
 *               data:
 *                 id: "t1b2c3d4-e5f6-7890-abcd-ef1234567890"
 *                 userId: "a1b2c3d4-e5f6-7890-abcd-ef1234567890"
 *                 title: "Implementar autenticação JWT"
 *                 description: "Adicionar middleware de autenticação na API"
 *                 status: "pending"
 *                 createdAt: "2025-04-02T12:00:00.000Z"
 *                 updatedAt: "2025-04-02T12:00:00.000Z"
 *       400:
 *         description: Dados inválidos
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 */
router.post('/', authenticate, create)

/**
 * @swagger
 * /api/v1/tasks/{id}:
 *   patch:
 *     tags: [Tasks]
 *     summary: Atualizar tarefa (parcial)
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               title:
 *                 type: string
 *                 example: "Implementar autenticação JWT (revisado)"
 *               description:
 *                 type: string
 *               status:
 *                 type: string
 *                 enum: [pending, in_progress, done]
 *                 example: "done"
 *     responses:
 *       200:
 *         description: Tarefa atualizada
 *         content:
 *           application/json:
 *             example:
 *               status: success
 *               data:
 *                 id: "t1b2c3d4-e5f6-7890-abcd-ef1234567890"
 *                 userId: "a1b2c3d4-e5f6-7890-abcd-ef1234567890"
 *                 title: "Implementar autenticação JWT (revisado)"
 *                 description: "Adicionar middleware de autenticação na API"
 *                 status: "done"
 *                 createdAt: "2025-04-02T12:00:00.000Z"
 *                 updatedAt: "2025-04-02T15:30:00.000Z"
 *       404:
 *         description: Tarefa não encontrada
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 */
router.patch('/:id', authenticate, update)

/**
 * @swagger
 * /api/v1/tasks/{id}:
 *   delete:
 *     tags: [Tasks]
 *     summary: Deletar tarefa
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       204:
 *         description: Tarefa deletada com sucesso
 *       404:
 *         description: Tarefa não encontrada
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 */
router.delete('/:id', authenticate, remove)

export default router
