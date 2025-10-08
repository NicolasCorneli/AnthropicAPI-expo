const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const claudeRoutes = require('./routes/claude.routes');

// Carrega variáveis de ambiente
dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Rota para monitoramento
app.get('/healthz', (req, res) => {
  res.status(200).send('OK');
});

// Rota do chat (onde o app vai se comunicar)
app.use('/api/claude', claudeRoutes);

app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
});
