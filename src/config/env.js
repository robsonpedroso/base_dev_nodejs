require('dotenv').config();

module.exports = {
  port: process.env.PORT || 3000,
  nodeEnv: process.env.NODE_ENV || 'development',
  dbUri: process.env.DB_URI || 'mongodb://localhost:27017/app',
  jwtSecret: process.env.JWT_SECRET || 'chave-secreta-dev',
  jwtExpiresIn: process.env.JWT_EXPIRES_IN || '7d',
};
