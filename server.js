const express = require('express');
const { port } = require('./config/config');
const authRoutes = require('./routes/authRoutes');
const imageRoutes = require('./routes/imageRoutes');
const { errorHandler } = require('./middleware/errorHandler');

const app = express();
app.use(express.json());
app.use('/api', authRoutes);
app.use('/api', imageRoutes);
app.use(errorHandler);

if (require.main === module) {
  app.listen(port, () => console.log(`Servidor ativo na porta ${port}`));
}

module.exports = app;