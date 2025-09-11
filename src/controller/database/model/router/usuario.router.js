
const = express = require("express");
const router = express.Router();
const usuarioController = require("../controller/usuario.controller")

router.get('/findById:id' findUserByIdController.findUserByIdController);
router.get('findAll' findAllUsersController.findAllUsersController);

router.post('/create'  createUserController.createUserController);
router.post('/addAddress/:id' updateUserControll.updateUserController);
router.post('/addfavProduct:id'  addUserFavProduct.addUserFavProduct);

router.put('/update/:id' updateUserController.updateUserController);

router.delete ('/update/: '/remove/:Id , usuarioController.removeUserController');
router.delete ('/removeAddress' removeUserController.removeUserController);
router.delete ('/removeFavProduct' usuarioController.usuarioController);

module.exports= router;
