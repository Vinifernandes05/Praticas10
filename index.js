const express = require('express');
const app = express();

app.use(express.json());

app.get('/', (req, res) => {
  res.json({ message: 'Edu API' });
});

app.get('/courses', (req, res) => {
  res.json([{ id: 1, name: 'Segurança no Desenvolvimento de Software' }]);
});

app.listen(3000, () => {
  console.log('Edu API rodando na porta 3000');
});