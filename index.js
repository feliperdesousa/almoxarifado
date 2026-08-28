import Fastify from 'fastify'
import cors from '@fastify/cors'
import pg from 'pg'

const servidor = Fastify()

servidor.post('/login', async (request, reply) => {
  const { usuario, senha } = request.body

  if (usuario === 'admin' && senha === '1234') {
    return { mensagem: 'Login realizado', usuario }
  }

  return reply.code(401).send({ erro: 'Usuário ou senha inválidos' })
})

servidor.get('/produtos', async () => {
  return produtos
})

servidor.post('/produtos', async (request, reply) => {
  const produto = {
    id: produtos.length + 1,
    ...request.body
  }

  produtos.push(produto)

  return reply.code(201).send(produto)
})

servidor.put('/produtos/:id', async (request, reply) => {
  const id = Number(request.params.id)
  const produto = produtos.find(p => p.id === id)

  if (!produto) {
    return reply.code(404).send({ erro: 'Produto não encontrado' })
  }

  Object.assign(produto, request.body)

  return produto
})

servidor.delete('/produtos/:id', async (request, reply) => {
  const id = Number(request.params.id)

  produtos = produtos.filter(p => p.id !== id)

  return { mensagem: 'Produto excluído' }
})

servidor.listen({
    port: 3000
})