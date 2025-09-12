const mongoose = require("mongoose");

function connectDataBase() {
    mongoose.connect("mongodb://localhost:27017",{
        userNewUrlParser: true,
        useUnifiedTopology: true,

    })
    .then(() => {
        console.log("MONGO DB CONECTADO");
    })
    .catch(() => {
        return console.log("Erro na conexao com o banco: ${err}");

    })
}
modulo.exports = connectToDataBase;
