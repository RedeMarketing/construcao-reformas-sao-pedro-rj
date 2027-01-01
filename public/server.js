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

// 2. Redirects 301 permanentes (single-hop, preservando query string) de aliases duplicados para URLs oficiais
const EXPLICIT_REDIRECTS = {
  'cidades/sao-pedro-da-aldeia': '/sao-pedro-da-aldeia/',
  'cidades/cabo-frio': '/cabo-frio/',
  'cidades/armacao-dos-buzios': '/armacao-dos-buzios/',
  'cidades/arraial-do-cabo': '/arraial-do-cabo/',
  'cidades/iguaba-grande': '/iguaba-grande/',
  'cidades/araruama': '/araruama/',
  'cidades/saquarema': '/saquarema/',
  'calculadora-de-poco-artesiano': '/calculadora-de-construcao-e-reforma/',
  'servicos/instalacoes-hidraulicas-e-redes-de-esgoto': '/servicos/instalacoes-hidraulicas-e-esgoto/',
};

function getQueryString(originalUrl) {
  const qsIndex = originalUrl.indexOf('?');
  return qsIndex !== -1 ? originalUrl.slice(qsIndex) : '';
}

app.use((req, res, next) => {
  const cleanLower = req.path.replace(/^\/+|\/+$/g, '').toLowerCase();
  const redirectTarget = EXPLICIT_REDIRECTS[cleanLower];
  if (redirectTarget) {
    return res.redirect(301, `${redirectTarget}${getQueryString(req.originalUrl)}`);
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

  const lowerPath = cleanPath.toLowerCase();
  const subrouteIndex = path.join(distPath, lowerPath, 'index.html');
  if (fs.existsSync(subrouteIndex)) {
    const canonicalPath = `/${lowerPath}/`;
    if (req.path !== canonicalPath) {
      return res.redirect(301, `${canonicalPath}${getQueryString(req.originalUrl)}`);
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
