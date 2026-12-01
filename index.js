import express from 'express';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';
import { readdirSync, existsSync } from 'fs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const app = express();
const port = process.env.PORT || 10000;

// En GitHub los archivos están en active/ y active/uv/.
const publicDir = join(__dirname, 'active');
const uvDir = join(publicDir, 'uv');

console.log('Iniciando servidor Waevo...');
console.log('Directorio raíz:', __dirname);
console.log('Directorio público:', publicDir);
console.log('Directorio UV:', uvDir);

app.get('/diagnostico', (req, res) => {
  const uvFiles = existsSync(uvDir) ? readdirSync(uvDir) : [];
  const expectedFiles = [
    'uv.bundle.js',
    'uv.config.js',
    'uv.handler.js',
    'uv.sw.js',
  ];

  res.json({
    servidor: 'OK',
    directorioRaiz: __dirname,
    directorioPublico: publicDir,
    carpetaPublicaExiste: existsSync(publicDir),
    carpetaUvExiste: existsSync(uvDir),
    archivosEnUv: uvFiles,
    archivosFaltantes: expectedFiles.filter((file) => !uvFiles.includes(file)),
    indexHtmlExiste: existsSync(join(publicDir, 'index.html')),
  });
});

// Publica /uv/... desde el directorio real active/uv/.
app.use(
  '/uv',
  express.static(uvDir, {
    fallthrough: false,
    setHeaders(res, filePath) {
      if (filePath.endsWith('.js')) {
        res.type('application/javascript');
      }

      if (filePath.endsWith('uv.sw.js')) {
        res.setHeader('Service-Worker-Allowed', '/');
      }

      res.setHeader('Cache-Control', 'no-cache');
    },
  }),
);

// Publica el resto de la web desde active/, no desde la raíz del repo.
app.use(express.static(publicDir));

// Si no existe un archivo/ruta, responde 404 en vez de devolver el HTML
// de la página principal con estado 200.
app.use((req, res) => {
  res.status(404).send('Not Found');
});

app.listen(port, () => {
  console.log(`Servidor Waevo escuchando en el puerto ${port}`);
});
