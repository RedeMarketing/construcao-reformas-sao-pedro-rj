const express = require('express');
const path = require('path');
const fs = require('fs');
const app = express();

const PORT = process.env.PORT || 3000;

// Encontra a pasta dist (seja no mesmo diretório ou no diretório pai)
const distPath = fs.existsSync(path.join(__dirname, 'dist'))
  ? path.join(__dirname, 'dist')
  : path.join(__dirname, '..', 'dist');

// 1. Redirecionamento permanente 301 de www para sem www preservando path e query string
app.use((req, res, next) => {
  const host = (req.headers.host || '').toLowerCase();
  if (host.startsWith('www.')) {
    const targetHost = host.replace(/^www\./, '');
    return res.redirect(301, `https://${targetHost}${req.originalUrl}`);
  }
  next();
});

app.use('/assets', express.static(path.join(distPath, 'assets'), {
  maxAge: '1y',
  immutable: true,
}));

app.use(express.static(distPath, { redirect: false }));

app.get('*', (req, res) => {
  const cleanPath = req.path.replace(/^\/+|\/+$/g, '');

  if (!cleanPath) {
    return res.sendFile(path.join(distPath, 'index.html'));
  }

  const subrouteIndex = path.join(distPath, cleanPath, 'index.html');
  if (fs.existsSync(subrouteIndex)) {
    if (!req.path.endsWith('/')) {
      const qsIndex = req.originalUrl.indexOf('?');
      const qs = qsIndex !== -1 ? req.originalUrl.slice(qsIndex) : '';
      return res.redirect(301, `/${cleanPath}/${qs}`);
    }
    return res.sendFile(subrouteIndex);
  }

  // URL inexistente retorna status HTTP 404 real (sem soft-404)
  const notFoundHtml = path.join(distPath, '404.html');
  if (fs.existsSync(notFoundHtml)) {
    return res.status(404).sendFile(notFoundHtml);
  }
  return res.status(404).sendFile(path.join(distPath, 'index.html'));
});

app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
});
