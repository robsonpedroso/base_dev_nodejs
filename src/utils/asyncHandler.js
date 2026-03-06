/**
 * Envolve funções assíncronas para repassar erros ao errorHandler (evita try/catch em cada controller).
 */
function asyncHandler(fn) {
  return (req, res, next) => {
    Promise.resolve(fn(req, res, next)).catch(next);
  };
}

module.exports = { asyncHandler };
