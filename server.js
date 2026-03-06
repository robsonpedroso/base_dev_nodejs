const app = require('./src/app');
const { port, connectDatabase } = require('./src/config');

connectDatabase().then(() => {
  app.listen(port, () => {
    console.log(`Servidor rodando em http://localhost:${port}`);
  });
});
