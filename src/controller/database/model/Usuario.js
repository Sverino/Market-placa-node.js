const mongoose = require("mongoose");
const { type } = require("os");

const UsuarioSchema = new mongoose.Schema({
    nome: { type: string, required: true },
    email:  { type: string, unique: true, required: true },
    senha:  { type: string, required: true },
    image :  { type: string, required: true },
    enderecos: [
        {
            rua: { type: string, required: true },
            numero: { type: Number, required: true },
            complemento: { type: string, required: false},
            cep: { type: string, required: true },
            createdAt: { type: string, required: true default: Data.now()},
        }
    ],
    createdAt: {type: Data, required: true default: Data.now()},
    prudutos_fav:[
        {
            _id: {type: mongoose.Schema.Types.ObjectId, required: true, unique: true, ref: "produto"},
            createdAt: { type: string, required: true default: Data.now()
                
             },

        }
    ],
    admin: {type: Boolean, required, default: false},
    

});

const Usuario = mongoose.model("Usuario", UsuarioSchema);

module.exports = Usuario;
