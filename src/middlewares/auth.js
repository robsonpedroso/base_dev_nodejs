/**
 * Middleware de autenticação (placeholder).
 * Substitua pela lógica real (JWT, sessão, etc.) quando configurar auth.
 */
function auth(req, res, next) {
  // Exemplo: const token = req.headers.authorization?.replace('Bearer ', '');
  // Validar token e anexar req.user
  next();
}

module.exports = { auth };
