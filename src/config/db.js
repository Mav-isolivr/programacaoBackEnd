// Arquivo de configuração do banco de dados

//importando o modulo mysql2 com suporte a promise
const mysql = require('mysql2/promise');

const db = mysql.createPool({
    host: ""
})