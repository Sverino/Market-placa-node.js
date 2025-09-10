const express = require("express")

const app = express();

const post = 3000;

app. use(express.json());

app.get("/", (req,res) => {
    res.send({
        message: "Bem vindo ao noss market-place"
    });
});

app.listen(port, () => {
    console.log('Servidor rodando em: htt://localhost:${3000}');

});