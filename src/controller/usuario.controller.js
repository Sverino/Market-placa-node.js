const UserService = require("../service/usuario.servicer");

const findUserByIdController = async (req, res) =>{
    try{
        const user = await UserService.findUserByIdService(req.paramas.id);

        if(!user){
            return res.status(404).send({message: "Usuario nao encontrado, tente novamente"});
        }
        return res.status(200).send(user);
    }catch (err){
        if(err.kind == "Objector"){
            console.log(err.kind == objectId);
            return res.status(400).send({message: 'ID informado, esta incorreto, tente novamente!'});
        }

        console.log('erro: ${err.message}');
        return res.status(500).send({message: 'Erro inesperado tente novamente!'});
    }
};

const findAllUsersController = async (req,res) => {
    try{
        return res.status(200).send(await UserService.findAllUsersService());
    }catch (err){
        console.log('erro: ${err.message}');
        return res.status(500).send({message: 'Erro inesperado tente novamente!'});
    }
};

const createUserController = async (req, res) => {
    try{
        const body = req.body;

        if(!body.nome){
            return res.status(400).send({message: 'O campo "nome" precisa ser preenchido!'});
        }
        
    }catch (err){
        console.log('erro: ${err.message}');
        return res.status(500).send({mesage: 'Erro inesperado tente novamente!'});
    }
};

const updateUserController = async (req, res ) => {
    try{
        const body = req.body;

        if(!body.nome){
            return res.status(400).send({message: 'O campo "nome" precisa ser preenchido!'});
        }
        const updatedUser = await UserService.updateUserService(req.params.id, body);
        return res.status(200).send(updatedUser);

    }catch (err){
        console.log('erro: ${err.message}');
        return res.status(500).send({mesage: 'Erro inesperado tente novamente!'});
    }
};

const removeUserController = async (req, res) => {
    try{
        const deleteUser = await UserService.removeUserService(req.paramas.id);

        if(deleterUser.deleterCount > 0){
            res.status(200).send({ message: 'Sucesso, usuario deletado!'});
        }else{
             res.status(404).send({ message: 'Usuario nao encontrado tente novamente!'});
        }


    }catch (err){
        console.log('erro: ${err.message}');
        return res.status(500).send({mesage: 'Erro inesperado tente novamente!'});
    }
};

const addUserAddressController = async ( req, res ) => {
    try{



    }catch (err){
        console.log('erro: ${err.message}');
        return res.status(500).send({mesage: 'Erro inesperado tente novamente!'});
    }
};

const removeUserAddressController = async (req, res) => {
    try{



    }catch (err){
        console.log('erro: ${err.message}');
        return res.status(500).send({mesage: 'Erro inesperado tente novamente!'});
    }
};

const addUserFavProductcontroller = async (req, res) => {
    try{



    }catch (err){
        console.log('erro: ${err.message}');
        return res.status(500).send({mesage: 'Erro inesperado tente novamente!'});
    }
};

const removeUserFavProductcontroller = async (req, res) => {
    try{



    }catch (err){
        console.log('erro: ${err.message}');
        return res.status(500).send({mesage: 'Erro inesperado tente novamente!'});
    }

};
module.exports = {
    findUserByIdController,
    findAllUsersController,
    createUserController,
    updateUserController,
    removeUserController,
    addUserAddressController,
    removeUserAddressController,
    addUserFavProductcontroller,
    removeUserFavProductcontroller,
    addUserFavProductcontroller,
    removeUserFavProductcontroller,
}