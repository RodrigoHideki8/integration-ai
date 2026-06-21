const { authenticateUser, generateToken } = require('../services/authService');
const { validateLoginRequest } = require('../validators/authValidator');

function login(req, res) {
  const validationError = validateLoginRequest(req.body);
  if (validationError) {
    return res.status(400).json({ success: false, error: validationError });
  }

  const { username, password } = req.body;
  const user = authenticateUser(username, password);

  if (!user) {
    return res.status(401).json({ success: false, error: 'Credenciais inválidas' });
  }

  const token = generateToken(user);
  return res.json({ success: true, token });
}

module.exports = { login };
