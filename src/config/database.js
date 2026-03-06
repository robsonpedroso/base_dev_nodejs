const mongoose = require('mongoose');
const { dbUri } = require('./env');

async function connectDatabase() {
  try {
    await mongoose.connect(dbUri);
    console.log('MongoDB conectado com sucesso');
  } catch (error) {
    console.error('Erro ao conectar ao MongoDB:', error.message);
    process.exit(1);
  }
}

module.exports = { connectDatabase };
