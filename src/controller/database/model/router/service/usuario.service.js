const Usuatio = require("../model.Usuario");

const findUserByIdController = (id) => {
    return Usuario.findUserById(id);
}

const findAllUserService = () => {
    return Usuario.find();
}

const createUserService = (body) => {
    return Usuario.create(body);
}

const updateUserService = (id, body) => {
    return Usuario.findByIdUpdate(id,body, {returnDocument: "after"});
}

const removeUserService = (id) => {
    return Usuario.findByAndRemove(id);
}

const adduserAddressService = (id) => {

}

const removeuserAddresService = (id) => {

}

const addUserFavProductService = (id, produto) => {

}

const removeUserFavProductService = (produto) => {

}

module.exports = {
    findUserByIdService,
    findAllUserService,
    createUserService,
    updateUserService,
    removeUserService,
    adduserAddressService,
    removeuserAddresService,
    addUserFavProductService,
    removeUserFavProductService,
}