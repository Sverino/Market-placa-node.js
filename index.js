const express = require("express");
const connectDataBase = require("./src/database/database"); //arquivo de conexap com o banco

const usuario = require("/src/reouter/usuario.router"); //arquivo de rotas do usuario



const app = express();

const port = 3000;

app. use(express.json());

connectDataBase(); //conectando com o banco

app.use("/usuario", usuario); //chando as rotas de usuario

app.get("/", (req,res) => {
    res.send({
        message: "Bem vindo ao noss market-place"
    });
});

app.listen(port, () => {
    console.log('Servidor rodando em: htt://localhost:${port}');

});

