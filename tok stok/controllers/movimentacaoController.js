const Movimentacao = require('../models/Movimentacao');
const Funcionario = require('../models/Funcionario');
const Produto = require('../models/Produto');

// Criar movimentação
exports.criarMovimentacao = async (req, res) => {
  try {
    const { id_movimentacao, data_hora, tipo, quantidade, id_funcionario_fk, id_produto_fk, id_funcionario, id_produto } = req.body;

    if (!id_movimentacao || !tipo || !quantidade) {
      return res.status(400).json({ 
        sucesso: false, 
        mensagem: 'Por favor, forneça id_movimentacao, tipo e quantidade' 
      });
    }

    // Aceitar tanto ObjectId quanto ID numérico
    let funcionario;
    if (id_funcionario_fk) {
      // Se for ObjectId
      funcionario = await Funcionario.findById(id_funcionario_fk);
    } else if (id_funcionario) {
      // Se for ID numérico
      funcionario = await Funcionario.findOne({ id_funcionario: parseInt(id_funcionario) });
    } else {
      return res.status(400).json({
        sucesso: false,
        mensagem: 'Por favor, forneça id_funcionario_fk ou id_funcionario'
      });
    }

    if (!funcionario) {
      return res.status(404).json({
        sucesso: false,
        mensagem: 'Funcionário não encontrado'
      });
    }

    // Aceitar tanto ObjectId quanto ID numérico
    let produto;
    if (id_produto_fk) {
      // Se for ObjectId
      produto = await Produto.findById(id_produto_fk);
    } else if (id_produto) {
      // Se for ID numérico
      produto = await Produto.findOne({ id_produto: parseInt(id_produto) });
    } else {
      return res.status(400).json({
        sucesso: false,
        mensagem: 'Por favor, forneça id_produto_fk ou id_produto'
      });
    }

    if (!produto) {
      return res.status(404).json({
        sucesso: false,
        mensagem: 'Produto não encontrado'
      });
    }

    // Validar se há estoque suficiente para saída
    if (tipo === 'SAIDA' && produto.estoque_atual < quantidade) {
      return res.status(400).json({
        sucesso: false,
        mensagem: `Estoque insuficiente. Estoque atual: ${produto.estoque_atual}`
      });
    }

    const movimentacao = await Movimentacao.create({
      id_movimentacao,
      data_hora: data_hora || new Date(),
      tipo,
      quantidade,
      id_funcionario_fk: funcionario._id,
      id_produto_fk: produto._id
    });

    // Popular referências para resposta
    await movimentacao.populate('id_funcionario_fk', 'id_funcionario nome');
    await movimentacao.populate('id_produto_fk', 'id_produto nome unidade_medida');

    res.status(201).json({
      sucesso: true,
      dados: movimentacao
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(400).json({
        sucesso: false,
        mensagem: 'ID da movimentação já existe'
      });
    }
    res.status(500).json({
      sucesso: false,
      mensagem: 'Erro ao criar movimentação',
      erro: error.message
    });
  }
};

// Listar todas as movimentações
exports.listarMovimentacoes = async (req, res) => {
  try {
    const { tipo, id_produto, id_funcionario, data_inicio, data_fim } = req.query;
    const query = {};

    if (tipo) query.tipo = tipo;
    if (id_produto) {
      const produto = await Produto.findOne({ id_produto: parseInt(id_produto) });
      if (produto) {
        query.id_produto_fk = produto._id;
      } else {
        // Se o produto não existe, retorna array vazio
        return res.status(200).json({
          sucesso: true,
          quantidade: 0,
          dados: []
        });
      }
    }
    if (id_funcionario) {
      const funcionario = await Funcionario.findOne({ id_funcionario: parseInt(id_funcionario) });
      if (funcionario) {
        query.id_funcionario_fk = funcionario._id;
      } else {
        // Se o funcionário não existe, retorna array vazio
        return res.status(200).json({
          sucesso: true,
          quantidade: 0,
          dados: []
        });
      }
    }
    if (data_inicio || data_fim) {
      query.data_hora = {};
      if (data_inicio) query.data_hora.$gte = new Date(data_inicio);
      if (data_fim) query.data_hora.$lte = new Date(data_fim);
    }

    const movimentacoes = await Movimentacao.find(query)
      .populate('id_funcionario_fk', 'id_funcionario nome')
      .populate('id_produto_fk', 'id_produto nome unidade_medida')
      .sort({ data_hora: -1 });

    res.status(200).json({
      sucesso: true,
      quantidade: movimentacoes.length,
      dados: movimentacoes
    });
  } catch (error) {
    res.status(500).json({
      sucesso: false,
      mensagem: 'Erro ao listar movimentações',
      erro: error.message
    });
  }
};

// Buscar movimentação por ID
exports.buscarMovimentacaoPorId = async (req, res) => {
  try {
    const movimentacao = await Movimentacao.findOne({ 
      id_movimentacao: req.params.id 
    })
      .populate('id_funcionario_fk', 'id_funcionario nome')
      .populate('id_produto_fk', 'id_produto nome unidade_medida');

    if (!movimentacao) {
      return res.status(404).json({
        sucesso: false,
        mensagem: 'Movimentação não encontrada'
      });
    }

    res.status(200).json({
      sucesso: true,
      dados: movimentacao
    });
  } catch (error) {
    res.status(500).json({
      sucesso: false,
      mensagem: 'Erro ao buscar movimentação',
      erro: error.message
    });
  }
};

// Atualizar movimentação
exports.atualizarMovimentacao = async (req, res) => {
  try {
    const { data_hora, tipo, quantidade, id_funcionario_fk, id_produto_fk } = req.body;
    const updateData = {};

    if (data_hora) updateData.data_hora = data_hora;
    if (tipo) updateData.tipo = tipo;
    if (quantidade) updateData.quantidade = quantidade;
    if (id_funcionario_fk) {
      const funcionario = await Funcionario.findById(id_funcionario_fk);
      if (!funcionario) {
        return res.status(404).json({
          sucesso: false,
          mensagem: 'Funcionário não encontrado'
        });
      }
      updateData.id_funcionario_fk = id_funcionario_fk;
    }
    if (id_produto_fk) {
      const produto = await Produto.findById(id_produto_fk);
      if (!produto) {
        return res.status(404).json({
          sucesso: false,
          mensagem: 'Produto não encontrado'
        });
      }
      updateData.id_produto_fk = id_produto_fk;
    }

    const movimentacao = await Movimentacao.findOneAndUpdate(
      { id_movimentacao: req.params.id },
      updateData,
      { new: true, runValidators: true }
    )
      .populate('id_funcionario_fk', 'id_funcionario nome')
      .populate('id_produto_fk', 'id_produto nome unidade_medida');

    if (!movimentacao) {
      return res.status(404).json({
        sucesso: false,
        mensagem: 'Movimentação não encontrada'
      });
    }

    res.status(200).json({
      sucesso: true,
      dados: movimentacao
    });
  } catch (error) {
    res.status(500).json({
      sucesso: false,
      mensagem: 'Erro ao atualizar movimentação',
      erro: error.message
    });
  }
};

// Deletar movimentação
exports.deletarMovimentacao = async (req, res) => {
  try {
    const movimentacao = await Movimentacao.findOne({ 
      id_movimentacao: req.params.id 
    });

    if (!movimentacao) {
      return res.status(404).json({
        sucesso: false,
        mensagem: 'Movimentação não encontrada'
      });
    }

    // Reverter o estoque antes de deletar
    const produto = await Produto.findById(movimentacao.id_produto_fk);
    if (produto) {
      if (movimentacao.tipo === 'ENTRADA') {
        produto.estoque_atual -= movimentacao.quantidade;
        if (produto.estoque_atual < 0) {
          produto.estoque_atual = 0;
        }
      } else if (movimentacao.tipo === 'SAIDA') {
        produto.estoque_atual += movimentacao.quantidade;
      }
      // AJUSTE não precisa reverter pois é um valor absoluto
      await produto.save();
    }

    // Deletar a movimentação
    await Movimentacao.deleteOne({ _id: movimentacao._id });

    res.status(200).json({
      sucesso: true,
      mensagem: 'Movimentação deletada com sucesso'
    });
  } catch (error) {
    res.status(500).json({
      sucesso: false,
      mensagem: 'Erro ao deletar movimentação',
      erro: error.message
    });
  }
};

