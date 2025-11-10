# Comandos

-npm init // Cria o package.json para iniciar um projeto node
- npm i nome_pacote // instala um pacote específico
-npm install // instala todos os pacotes do packege.jason
ou
npm i // instala todos os pacotes do package.json

# Comandos Git 

// configura usuário e email do git na maquina
- git init (inicia o git em uma pasta)
- git remote add origin _url_do_github_// vincula meu projeto local ao repositório do github.

# Tópicos Importantes 

- O que é framework
- O que é JavaScript
- O que é npm (Node Package Manager)
- O que é node.js
- O que é Express
- Protocolo http
- Métodos http (GET, POST, PUT, PATCH, DELETE)
- Como mudar o formato de importação/ exportação de require para import 
(Adicionar no package.json a propiedade type: "module)

--watch (parametro para rodara um js em modo dev, que permite rodar novamente o script quando algum arquivo é alternado)

Sintaxe básica de uma rota da API 

app.post('/produto', (req, res) => {
        res.json({message: 'Criando com sucesso!'})
})

- método: post (criar/inserir) 
- Rota ou endereço: /produto
- tipo de resposta: json


app.post('/profile'
app.get('/profile'
app.get('/profile/:id'
app.put('/profile/:id'

o que é M V C
        O I O
        D E N
        E W T
        L   R
            O
            L
            L
            E
            R

model: Acesso ao banco de Dados, definir as regras de Negócio
view: Apresentação para o usuario
controller: Entrada de dados / processamento de dados / saída de dados

O QUE É PADRÃO DE PROJETO DE SOFTWARE:( design patter')
(é uma forma de fazer a codificação, de uma forma de organizar o que é amplamente conhecido)



materia nova:

o que é: O R M
         B E O
         J L D
         E A E
         C T L 
         T I   
           O
           N
           A
           L 

UMA FERRAMENTA DE RELACIONAMENTO ENTRE MEU OBJETO JAVA SCRIPT E A BASE DE DADOS

ferramentas DEV (-D) são ferramentas que nós usamos durante os desenvolvimento
a as dependencias fazem parte do projeto inteiro.



Se tiver uma quebra de senha no site devido a um vazamento de JWT_SECRET, todos os usuarios terá que refazer um login no site.