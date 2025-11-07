const mongoose = require('mongoose');

const movimentacaoSchema = new mongoose.Schema({
  id_movimentacao: {
    type: Number,
    required: true,
    unique: true
  },
  data_hora: {
    type: Date,
    required: true,
    default: Date.now
  },
  tipo: {
    type: String,
    required: true,
    enum: ['ENTRADA', 'SAIDA', 'AJUSTE']
  },
  quantidade: {
    type: Number,
    required: true,
    min: 1
  },
  id_funcionario_fk: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Funcionario',
    required: true
  },
  id_produto_fk: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Produto',
    required: true
  }
}, {
  timestamps: true
});

// Índices para melhor performance
movimentacaoSchema.index({ id_funcionario_fk: 1 });
movimentacaoSchema.index({ id_produto_fk: 1 });
movimentacaoSchema.index({ data_hora: -1 });
movimentacaoSchema.index({ tipo: 1 });

// Middleware para atualizar estoque do produto após salvar
movimentacaoSchema.post('save', async function() {
  try {
    const Produto = mongoose.model('Produto');
    const produto = await Produto.findById(this.id_produto_fk);
    
    if (produto) {
      if (this.tipo === 'ENTRADA') {
        produto.estoque_atual += this.quantidade;
      } else if (this.tipo === 'SAIDA') {
        produto.estoque_atual -= this.quantidade;
        if (produto.estoque_atual < 0) {
          produto.estoque_atual = 0;
        }
      } else if (this.tipo === 'AJUSTE') {
        produto.estoque_atual = this.quantidade;
      }
      await produto.save();
    }
  } catch (error) {
    console.error('Erro ao atualizar estoque:', error);
  }
});

module.exports = mongoose.model('Movimentacao', movimentacaoSchema);

