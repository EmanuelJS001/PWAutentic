import express from 'express'

import { usuarios } from './dados/usuarios.js'
import { listaTarefas } from './dados/tarefas.js'
import { devs } from './dados/devs.js'

const app = express()

app.use(express.json())

app.get('/tarefas', (req, res) => {
  res.json(listaTarefas)
})

app.get('/usuarios', (req, res) => {
  res.json(devs)
})

app.post('/login', (req, res) => {
  const { usuario, senha } = req.body

  const usuarioEncontrado = usuarios.find(u => u.usuario === usuario)

  if (!usuarioEncontrado) {
    return res.status(401).send({ erro: "Usuário não encontrado" })
  }

  if (senha !== usuarioEncontrado.senha) {
    return res.status(401).send({ erro: "Senha inválida" })
  }

  const token = "token-" + usuarioEncontrado.id

  res.send({ token })
})

app.get('/tarefas/relevancia', (req, res) => {
  const ordenadas = [...listaTarefas].sort((a, b) => b.relevancia - a.relevancia)
  res.json(ordenadas)
})

app.get('/tarefas/status/:status', (req, res) => {
  const { status } = req.params

  const filtradas = listaTarefas.filter(t => t.status === status)

  res.json(filtradas)
})

app.listen(3000, () => {
  console.log('Server is running on http://localhost:3000')
})