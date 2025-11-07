const Funcionario = require('../models/Funcionario');

// Criar funcionário
exports.criarFuncionario = async (req, res) => {
  try {
    const { id_funcionario, nome, senha } = req.body;

    if (!id_funcionario || !nome || !senha) {
      return res.status(400).json({ 
        sucesso: false, 
        mensagem: 'Por favor, forneça id_funcionario, nome e senha' 
      });
    }

    const funcionario = await Funcionario.create({
      id_funcionario,
      nome,
      senha
    });

    res.status(201).json({
      sucesso: true,
      dados: funcionario
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(400).json({
        sucesso: false,
        mensagem: 'ID do funcionário já existe'
      });
    }
    res.status(500).json({
      sucesso: false,
      mensagem: 'Erro ao criar funcionário',
      erro: error.message
    });
  }
};

// Listar todos os funcionários
exports.listarFuncionarios = async (req, res) => {
  try {
    const funcionarios = await Funcionario.find().select('-senha');
    res.status(200).json({
      sucesso: true,
      quantidade: funcionarios.length,
      dados: funcionarios
    });
  } catch (error) {
    res.status(500).json({
      sucesso: false,
      mensagem: 'Erro ao listar funcionários',
      erro: error.message
    });
  }
};

// Buscar funcionário por ID
exports.buscarFuncionarioPorId = async (req, res) => {
  try {
    const funcionario = await Funcionario.findOne({ 
      id_funcionario: req.params.id 
    }).select('-senha');

    if (!funcionario) {
      return res.status(404).json({
        sucesso: false,
        mensagem: 'Funcionário não encontrado'
      });
    }

    res.status(200).json({
      sucesso: true,
      dados: funcionario
    });
  } catch (error) {
    res.status(500).json({
      sucesso: false,
      mensagem: 'Erro ao buscar funcionário',
      erro: error.message
    });
  }
};

// Atualizar funcionário
exports.atualizarFuncionario = async (req, res) => {
  try {
    const { nome, senha } = req.body;
    const updateData = {};

    if (nome) updateData.nome = nome;
    if (senha) updateData.senha = senha;

    const funcionario = await Funcionario.findOneAndUpdate(
      { id_funcionario: req.params.id },
      updateData,
      { new: true, runValidators: true }
    ).select('-senha');

    if (!funcionario) {
      return res.status(404).json({
        sucesso: false,
        mensagem: 'Funcionário não encontrado'
      });
    }

    res.status(200).json({
      sucesso: true,
      dados: funcionario
    });
  } catch (error) {
    res.status(500).json({
      sucesso: false,
      mensagem: 'Erro ao atualizar funcionário',
      erro: error.message
    });
  }
};

// Deletar funcionário
exports.deletarFuncionario = async (req, res) => {
  try {
    const funcionario = await Funcionario.findOneAndDelete({ 
      id_funcionario: req.params.id 
    });

    if (!funcionario) {
      return res.status(404).json({
        sucesso: false,
        mensagem: 'Funcionário não encontrado'
      });
    }

    res.status(200).json({
      sucesso: true,
      mensagem: 'Funcionário deletado com sucesso'
    });
  } catch (error) {
    res.status(500).json({
      sucesso: false,
      mensagem: 'Erro ao deletar funcionário',
      erro: error.message
    });
  }
};

