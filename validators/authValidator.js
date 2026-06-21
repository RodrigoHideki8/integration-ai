function validateLoginRequest(body) {
  if (!body || typeof body !== 'object') {
    return 'Payload inválido';
  }

  if (!body.username || typeof body.username !== 'string') {
    return 'O campo username é obrigatório';
  }

  if (!body.password || typeof body.password !== 'string') {
    return 'O campo password é obrigatório';
  }

  return null;
}

module.exports = { validateLoginRequest };
