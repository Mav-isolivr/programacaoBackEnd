// Arquivo de configuração do servidor

const express = require('express');   //importando um modulo externo para meu projeto; cria a instancia do express
const app = express();
const port = 3000;

app.use(express.json()); //permite que o servidor leia os dados em JSON enviados pelo corpo da requisição

// Rota principal GET => localhost3000/
app.get('/', (req, res) =>{
    res.send("Olá pessoal, estou no navegador")
})

//iniciar o servidor
app.listen(port, () => {
    console.log(`Servidor rodando na porta ${port}. Abra http://localhost:${port}`)
});  