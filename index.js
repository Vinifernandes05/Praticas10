app.get('/calc', (req, res) => {
  const expr = req.query.expr || '2+2';
  // Não use eval: aceita apenas uma operação simples entre dois números
  const match = /^\s*(-?\d+(?:\.\d+)?)\s*([+\-*/])\s*(-?\d+(?:\.\d+)?)\s*$/.exec(expr);
  if (!match) {
    return res.status(400).json({ error: 'Expressão inválida' });
  }
  const a = parseFloat(match[1]);
  const b = parseFloat(match[3]);
  const ops = {
    '+': (x, y) => x + y,
    '-': (x, y) => x - y,
    '*': (x, y) => x * y,
    '/': (x, y) => (y === 0 ? null : x / y),
  };
  res.json({ result: ops[match[2]](a, b) });
});