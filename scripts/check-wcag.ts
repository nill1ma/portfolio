import { execSync, spawn } from 'child_process';
import { createServer } from 'http';
import { readFile } from 'fs/promises';
import { extname, join, normalize } from 'path';

// Porta dedicada para não auditar por engano outro projeto rodando em 4321.
const PORT = Number(process.env.WCAG_PORT || 4329);
const URL = `http://localhost:${PORT}/`;
const DIST = join(process.cwd(), 'dist');

const MIME: Record<string, string> = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css',
  '.js': 'text/javascript',
  '.svg': 'image/svg+xml',
  '.jpg': 'image/jpeg',
  '.png': 'image/png',
  '.ico': 'image/x-icon',
  '.webmanifest': 'application/manifest+json',
  '.json': 'application/json',
  '.txt': 'text/plain',
  '.xml': 'application/xml',
};

// Servidor estático mínimo para o dist/ (evita conflito com astro dev/preview já abertos).
const server = createServer(async (req, res) => {
  const path = decodeURIComponent((req.url || '/').split('?')[0]);
  let file = normalize(join(DIST, path));
  if (!file.startsWith(DIST)) {
    res.writeHead(403).end();
    return;
  }
  if (path.endsWith('/')) file = join(file, 'index.html');
  try {
    const body = await readFile(file);
    res.writeHead(200, { 'Content-Type': MIME[extname(file)] || 'application/octet-stream' }).end(body);
  } catch {
    res.writeHead(404).end();
  }
});

function runAxe(): Promise<number> {
  return new Promise((resolve) => {
    const axe = spawn(
      'npx',
      ['axe', URL, '--tags', 'wcag2a,wcag2aa,wcag21a,wcag21aa,wcag22aa', '--load-delay', '1000', '--exit'],
      { stdio: 'inherit' },
    );
    axe.on('close', (code) => resolve(code ?? 1));
  });
}

async function main() {
  // 1. Build de produção (o mesmo HTML que vai para o ar).
  console.log('🏗️  Gerando build para a auditoria...');
  execSync('npx astro build', { stdio: 'pipe' });

  // 2. Serve o dist/ numa porta só dele.
  await new Promise<void>((resolve, reject) => {
    server.once('error', (err: NodeJS.ErrnoException) =>
      reject(err.code === 'EADDRINUSE' ? new Error(`Porta ${PORT} ocupada. Defina WCAG_PORT.`) : err),
    );
    server.listen(PORT, resolve);
  });

  // 3. axe com as regras WCAG 2.0/2.1 A e AA. --exit sai com código 1 se houver violações.
  console.log(`🔍 Rodando checagem WCAG 2.1 AA em ${URL}...`);
  const code = await runAxe();
  server.close();

  if (code !== 0) {
    console.error('❌ WCAG check failed (veja as violações acima)');
    process.exit(1);
  }
  console.log('✅ WCAG check passed');
}

main().catch((err) => {
  console.error(`❌ ${err.message}`);
  server.close();
  process.exit(1);
});
