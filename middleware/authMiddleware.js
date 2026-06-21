const jwt = require('jsonwebtoken');
const { jwtSecret } = require('../config/config');

function authenticate(req, res, next) {
  const authorizationHeader = req.headers.authorization;

  if (!authorizationHeader) {
    return res.status(401).json({ success: false, error: 'Acesso negado' });
  }

  const [, token] = authorizationHeader.split(' ');

  if (!token) {
    return res.status(401).json({ success: false, error: 'Token ausente' });
  }

  try {
    req.user = jwt.verify(token, jwtSecret);
    return next();
  } catch (error) {
    return res.status(403).json({ success: false, error: 'Token inválido' });
  }
}

module.exports = { authenticate };
