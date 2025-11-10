import express from 'express'

const fornecedorRouter = express.Router()

// Criar fornecedor
fornecedorRouter.post('/', (req, res) => {
  const dados = req.body
  res.json({
    message: 'Fornecedor criado com sucesso!',
    fornecedor: dados
  })
})

// Listar todos os fornecedores
fornecedorRouter.get('/', (req, res) => {
  res.json({ message: 'Fornecedores consultados com sucesso!' })
})

// Consultar fornecedor por ID
fornecedorRouter.get('/:id', (req, res) => {
  const id = req.params.id
  res.json({ message: `Fornecedor com ID ${id} consultado com sucesso!` })
})

// Editar fornecedor
fornecedorRouter.put('/:id', (req, res) => {
  const id = req.params.id
  const dados = req.body
  res.json({
    message: `Fornecedor com ID ${id} editado com sucesso!`,
    fornecedor: dados
  })
})

// Deletar fornecedor
fornecedorRouter.delete('/:id', (req, res) => {
  const id = req.params.id
  res.json({ message: `Fornecedor com ID ${id} excluído com sucesso!` })
})

export default fornecedorRouter
