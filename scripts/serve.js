const http = require('http');
const fs = require('fs');
const path = require('path');
const { URL } = require('url');

const port = process.env.PORT ? Number(process.env.PORT) : 8080;
const rootDir = process.cwd();

function contentTypeFor(filePath) {
  const ext = path.extname(filePath).toLowerCase();
  switch (ext) {
    case '.html':
      return 'text/html; charset=utf-8';
    case '.css':
      return 'text/css; charset=utf-8';
    case '.js':
      return 'application/javascript; charset=utf-8';
    case '.json':
      return 'application/json; charset=utf-8';
    case '.png':
      return 'image/png';
    case '.jpg':
    case '.jpeg':
      return 'image/jpeg';
    case '.svg':
      return 'image/svg+xml; charset=utf-8';
    default:
      return 'application/octet-stream';
  }
}

function safeJoin(root, target) {
  // Evita acessar caminhos fora da pasta do projeto.
  const resolved = path.resolve(root, '.' + target);
  if (!resolved.startsWith(root)) throw new Error('Invalid path');
  return resolved;
}

const server = http.createServer((req, res) => {
  try {
    const reqUrl = new URL(req.url, `http://${req.headers.host}`);
    const pathname = decodeURIComponent(reqUrl.pathname);

    let filePath;
    if (pathname === '/' || pathname === '') {
      filePath = path.join(rootDir, 'index.html');
    } else {
      filePath = safeJoin(rootDir, pathname);
    }

    if (!fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
      res.statusCode = 404;
      res.setHeader('Content-Type', 'text/plain; charset=utf-8');
      res.end('404 - arquivo não encontrado');
      return;
    }

    res.statusCode = 200;
    res.setHeader('Content-Type', contentTypeFor(filePath));
    fs.createReadStream(filePath).pipe(res);
  } catch (err) {
    res.statusCode = 500;
    res.setHeader('Content-Type', 'text/plain; charset=utf-8');
    res.end(`500 - erro no servidor: ${err.message}`);
  }
});

server.listen(port, () => {
  console.log(`Servidor em http://localhost:${port}`);
});

