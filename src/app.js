require('dotenv').config();
const express = require('express');
const routes = require('./routes');
const { requestLogger, errorHandler } = require('./middlewares');

const app = express();

app.use(express.json());
app.use(requestLogger);

app.use('/api', routes);

app.use((req, res) => {
  res.status(404).json({ success: false, error: 'Rota não encontrada' });
});
app.use(errorHandler);

module.exports = app;
