const express = require("express");
const connectDataBase = require("./src/database/database");

const app = express();

const port = 3000;

app. use(express.json());

connectDataBase();

app.get("/", (req,res) => {
    res.send({
        message: "Bem vindo ao noss market-place"
    });
});

app.listen(port, () => {
    console.log('Servidor rodando em: htt://localhost:${port}');

});

