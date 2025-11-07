const express = require('express');
const router = express.Router();
const funcionarioController = require('../controllers/funcionarioController');

// Rotas para Funcionários
router.post('/', funcionarioController.criarFuncionario);
router.get('/', funcionarioController.listarFuncionarios);
router.get('/:id', funcionarioController.buscarFuncionarioPorId);
router.put('/:id', funcionarioController.atualizarFuncionario);
router.delete('/:id', funcionarioController.deletarFuncionario);

module.exports = router;

