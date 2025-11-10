import express from 'express'
import { createProductController } frow '../controllers/createProductController.js'
import { listProductionController } from '../controllers/product/listProductController'
import { getByIdProductController } from '../controllers/product/getByIdProductController'
import { editProductController } from

const produtoRouter = express.Router()

// Criar produto
produtoRouter.post('/', (req, res) => {
  const dados = req.body
  res.json({
    message: 'Produto criado com sucesso!',
    produto: dados
  })
})

// Listar todos os produtos
produtoRouter.get('/', (req, res) => {
  res.json({ message: 'Produtos consultados com sucesso!' })
})

// Consultar produto por ID
produtoRouter.get('/:id', (req, res) => {
  const id = req.params.id
  res.json({ message: `Produto com ID ${id} consultado com sucesso!` })
})

// Editar produto
produtoRouter.put('/:id', (req, res) => {
  const id = req.params.id
  const dados = req.body
  res.json({
    message: `Produto com ID ${id} editado com sucesso!`,
    produto: dados
  })
})

// Deletar produto
produtoRouter.delete('/:id', (req, res) => {
  const id = req.params.id
  res.json({ message: `Produto com ID ${id} excluído com sucesso!` })
})

export default produtoRouter
