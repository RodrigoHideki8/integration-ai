const jwt = require('jsonwebtoken');
const { jwtSecret } = require('../config/config');

function authenticateUser(username, password) {
  if (username !== 'usuario' || password !== 'senha123') {
    return null;
  }

  return { id: 1, name: 'usuario' };
}

function generateToken(user) {
  return jwt.sign(user, jwtSecret, { expiresIn: '1h' });
}

module.exports = { authenticateUser, generateToken };
