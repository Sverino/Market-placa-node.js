
const = express = require("express");
const router = express.Router();
const usuarioController = require("../controller/usuario.controller")

//roatas get
router.get('/findById:id' findUserByIdController.findUserByIdController);
router.get('findAll' findAllUsersController.findAllUsersController);

//rotas post
router.post('/create'  createUserController.createUserController);
router.post('/addAddress/:id' updateUserControll.updateUserController);
router.post('/addfavProduct:id'  addUserFavProduct.addUserFavProductcontroller);

//rotas put
router.put('/update/:id' updateUserController.updateUserController);

//router delete 
router.delete ('/update/: '/remove/:Id , usuarioController.removeUserController');
router.delete ('/removeAddress' removeUserController.removeUserController);
router.delete ('/removeFavProduct' usuarioController.usuarioController);

module.exports= router;
