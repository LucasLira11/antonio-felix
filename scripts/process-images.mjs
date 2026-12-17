/**
 * Tratamento padrão das fotografias do site.
 *
 * Uso: node scripts/process-images.mjs <entrada> <saída.jpg>
 *
 * - Redimensiona para no máximo 2400px no maior lado.
 * - Aplica o tratamento uniforme da direção fotográfica
 *   (saturação levemente reduzida, contraste sutil), para que
 *   fotos de origens diferentes pareçam um único ensaio.
 * - Salva JPEG progressivo (o Next.js gera AVIF/WebP sob demanda).
 *
 * Opcional: use-o também nas fotos reais das obras, para manter a coerência.
 */
import sharp from "sharp";

const [input, output] = process.argv.slice(2);
if (!input || !output) {
  console.error("Uso: node scripts/process-images.mjs <entrada> <saída.jpg>");
  process.exit(1);
}

const info = await sharp(input)
  .rotate()
  .resize({ width: 2400, height: 2400, fit: "inside", withoutEnlargement: true })
  .modulate({ saturation: 0.84 })
  .linear(1.04, -4)
  .jpeg({ quality: 84, progressive: true, mozjpeg: true })
  .toFile(output);

console.log(`${output} ${info.width}x${info.height}`);
