const express = require('express');
const router = express.Router();
const userController = require('../controllers/userControllers');

router.post('/signup', userController.register);
router.post('/login', userController.login);
router.get('/', userController.listAll);
router.delete('/:id', userController.delete);

module.exports = router;