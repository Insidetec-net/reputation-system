import express from 'express';

const app = express();

app.use(express.json());

// Rota de teste (Healthcheck)
app.get('/health', (req, res) => {
  res.json({ status: 'ok', message: 'Motor de Reputação Online e Operacional' });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`🚀 Servidor rodando na porta ${PORT}`);
});