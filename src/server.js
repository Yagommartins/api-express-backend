import express from 'express'

const app = express()
const port = 3333

app.use(express.json()) //

app.put('/profile', (req, res) => {
  const dados = req.body
  res.json({
    message: 'Usuario criado com sucesso!',
    profile: dados
  })
})

app.get('/', (req, res) => {
  console.log('Foi feito um GET na raiz/')
  res.json({message: 'Ola mundo JSON!'})
})

app.get('/', (req, res) => {
  console.log('Foi feito um GET no produto/')
  res.json({produto: 'PC Game'})
})

app.post('/produto', (req, res) => {
  console.log('Foi feito um GET no produto/')
  res.json({produto: 'PC Game'})
})

app.post('/profile', (req, res) => {
  console.log('usuario editado com sucesso/')
  res.json({produto: 'PC Game'})
})

app.put('/profile', (req, res) => {
 //pegar dados do usuário
  res.json({message: 'usuario criado com sucesso'})
})

app.delete('/profile', (req, res) => {
 //apagar dados do usuário
  res.json({message: 'usuario apagado com sucesso'})
})



app.listen(port, () => {
  console.log(`API Rodando em http://localhost:${port}`)
})
