import express from 'express'

const app = express()
const port = 3333

app.use(express.json())

// Rota para atualizar carro por ID
app.put('/car/:id', (req, res) => {
  const id = req.params.id
  const { marca, modelo } = req.body

  res.json({
    message: `Carro ${marca} ${modelo} com ID ${id} alterado com sucesso!`,
    car: {
      id,
      marca,
      modelo
    }
  })
})

app.listen(port, () => {
  console.log(`API rodando em http://localhost:${port}`)
})
