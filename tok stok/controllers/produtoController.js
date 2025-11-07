const Produto = require('../models/Produto');

// Criar produto
exports.criarProduto = async (req, res) => {
  try {
    const { id_produto, nome, unidade_medida, estoque_atual, estoque_minimo } = req.body;

    if (!id_produto || !nome || !unidade_medida) {
      return res.status(400).json({ 
        sucesso: false, 
        mensagem: 'Por favor, forneça id_produto, nome e unidade_medida' 
      });
    }

    const produto = await Produto.create({
      id_produto,
      nome,
      unidade_medida,
      estoque_atual: estoque_atual || 0,
      estoque_minimo: estoque_minimo || 0
    });

    res.status(201).json({
      sucesso: true,
      dados: produto
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(400).json({
        sucesso: false,
        mensagem: 'ID do produto já existe'
      });
    }
    res.status(500).json({
      sucesso: false,
      mensagem: 'Erro ao criar produto',
      erro: error.message
    });
  }
};

// Listar todos os produtos
exports.listarProdutos = async (req, res) => {
  try {
    const produtos = await Produto.find().sort({ nome: 1 });
    res.status(200).json({
      sucesso: true,
      quantidade: produtos.length,
      dados: produtos
    });
  } catch (error) {
    res.status(500).json({
      sucesso: false,
      mensagem: 'Erro ao listar produtos',
      erro: error.message
    });
  }
};

// Buscar produto por ID
exports.buscarProdutoPorId = async (req, res) => {
  try {
    const produto = await Produto.findOne({ 
      id_produto: req.params.id 
    });

    if (!produto) {
      return res.status(404).json({
        sucesso: false,
        mensagem: 'Produto não encontrado'
      });
    }

    res.status(200).json({
      sucesso: true,
      dados: produto
    });
  } catch (error) {
    res.status(500).json({
      sucesso: false,
      mensagem: 'Erro ao buscar produto',
      erro: error.message
    });
  }
};

// Buscar produtos com estoque baixo
exports.produtosEstoqueBaixo = async (req, res) => {
  try {
    const produtos = await Produto.find({
      $expr: { $lte: ['$estoque_atual', '$estoque_minimo'] }
    }).sort({ nome: 1 });

    res.status(200).json({
      sucesso: true,
      quantidade: produtos.length,
      dados: produtos
    });
  } catch (error) {
    res.status(500).json({
      sucesso: false,
      mensagem: 'Erro ao buscar produtos com estoque baixo',
      erro: error.message
    });
  }
};

// Atualizar produto
exports.atualizarProduto = async (req, res) => {
  try {
    const { nome, unidade_medida, estoque_atual, estoque_minimo } = req.body;
    const updateData = {};

    if (nome) updateData.nome = nome;
    if (unidade_medida) updateData.unidade_medida = unidade_medida;
    if (estoque_atual !== undefined) updateData.estoque_atual = estoque_atual;
    if (estoque_minimo !== undefined) updateData.estoque_minimo = estoque_minimo;

    const produto = await Produto.findOneAndUpdate(
      { id_produto: req.params.id },
      updateData,
      { new: true, runValidators: true }
    );

    if (!produto) {
      return res.status(404).json({
        sucesso: false,
        mensagem: 'Produto não encontrado'
      });
    }

    res.status(200).json({
      sucesso: true,
      dados: produto
    });
  } catch (error) {
    res.status(500).json({
      sucesso: false,
      mensagem: 'Erro ao atualizar produto',
      erro: error.message
    });
  }
};

// Deletar produto
exports.deletarProduto = async (req, res) => {
  try {
    const produto = await Produto.findOneAndDelete({ 
      id_produto: req.params.id 
    });

    if (!produto) {
      return res.status(404).json({
        sucesso: false,
        mensagem: 'Produto não encontrado'
      });
    }

    res.status(200).json({
      sucesso: true,
      mensagem: 'Produto deletado com sucesso'
    });
  } catch (error) {
    res.status(500).json({
      sucesso: false,
      mensagem: 'Erro ao deletar produto',
      erro: error.message
    });
  }
};

