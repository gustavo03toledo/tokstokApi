const mongoose = require('mongoose');

const produtoSchema = new mongoose.Schema({
  id_produto: {
    type: Number,
    required: true,
    unique: true
  },
  nome: {
    type: String,
    required: true,
    trim: true
  },
  unidade_medida: {
    type: String,
    required: true,
    trim: true,
    enum: ['UN', 'KG', 'LT', 'MT', 'CX', 'PC']
  },
  estoque_atual: {
    type: Number,
    required: true,
    default: 0,
    min: 0
  },
  estoque_minimo: {
    type: Number,
    required: true,
    default: 0,
    min: 0
  }
}, {
  timestamps: true
});

// Índice para busca por nome
produtoSchema.index({ nome: 'text' });

module.exports = mongoose.model('Produto', produtoSchema);

