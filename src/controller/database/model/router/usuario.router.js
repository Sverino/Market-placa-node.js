
const express = require("express");
const router = express.Router();
const usuarioController = require("../controller/usuario.controller")

//rotas get
router.get('/findById:id', usuarioController.findUserByIdController);
router.get('findAll', usuarioController.findAllUsersController);

//rotas post
router.post('/create', usuarioController.createUserController);
router.post('/addAddress/:id', usuarioControll.updateUserController);
router.post('/addfavProduct:id', usuarioController.addUserFavProductcontroller);

//rotas put
router.put('/update/:id', usuarioController.updateUserController);

//router delete 
router.delete ('/remove/:Id, usuarioController.removeUserController');
router.delete ('/removeAddress/:id', usuarioController.removeUserAddressController);
router.delete ('/removeFavProduct/:id', usuarioController.removeUserFavProductController);

module.exports = router;
