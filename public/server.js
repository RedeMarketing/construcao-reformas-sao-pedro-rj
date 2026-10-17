const express = require('express');
const path = require('path');
const fs = require('fs');
const app = express();

const PORT = process.env.PORT || 3000;

// Encontra a pasta dist (seja no mesmo diretório ou no diretório pai)
const distPath = fs.existsSync(path.join(__dirname, 'dist')) 
  ? path.join(__dirname, 'dist') 
  : path.join(__dirname, '..', 'dist');

app.use(express.static(distPath));

app.get('*', (req, res) => {
  const cleanPath = req.path.replace(/^\/+|\/+$/g, '');
  const subrouteIndex = path.join(distPath, cleanPath, 'index.html');
  if (cleanPath && fs.existsSync(subrouteIndex)) {
    return res.sendFile(subrouteIndex);
  }
  res.sendFile(path.join(distPath, 'index.html'));
});

app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
});
