const express = require('express');
const router = express.Router();
const produtoController = require('../controllers/produtoController');

// Rotas para Produtos
router.post('/', produtoController.criarProduto);
router.get('/', produtoController.listarProdutos);
router.get('/estoque-baixo', produtoController.produtosEstoqueBaixo);
router.get('/:id', produtoController.buscarProdutoPorId);
router.put('/:id', produtoController.atualizarProduto);
router.delete('/:id', produtoController.deletarProduto);

module.exports = router;

