import express from 'express'

const rounter = express.Router()

rounter.post('/', (req, res) => {
  const dados = req.body
  res.json({
    message: 'Usuário criado com sucesso!',
    profile: dados
  })
})

// Lista todos os Profiles
rounter.get('/', (req, res) => {
  res.json({message: 'Usuários consultados com sucesso!'})
})

// Consulta um Profile específico
rounter.get('/:id', (req, res) => {
  const id = req.params.id
  res.json({message: `Usuário com ID${id} consultado com sucesso!`})
})

rounter.put('/', (req, res) => {
  const id = req.params.id
  const dados = req.body
  res.json({
    message: 'Usuário editado com sucesso!',
    profile: dados
  })
})

rounter.delete('/:id', (req, res) => {
  const id = req.params.id
  res.json({message: `Usuário  com ID ${id} excluído com sucesso!`})
})

export default rounter