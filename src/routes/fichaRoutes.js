const express = require('express');
const router = express.Router();
const fichaController = require('../controllers/fichaControllers');

router.post('/gerar', fichaController.generate);
router.get('/:usuario_id', fichaController.list);
router.delete('/:id', fichaController.delete); 

module.exports = router;