const express = require('express');
const router = express.Router();
const movimentacaoController = require('../controllers/movimentacaoController');

// Rotas para Movimentações
router.post('/', movimentacaoController.criarMovimentacao);
router.get('/', movimentacaoController.listarMovimentacoes);
router.get('/:id', movimentacaoController.buscarMovimentacaoPorId);
router.put('/:id', movimentacaoController.atualizarMovimentacao);
router.delete('/:id', movimentacaoController.deletarMovimentacao);

module.exports = router;

