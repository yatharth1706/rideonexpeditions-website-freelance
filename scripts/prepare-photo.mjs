/**
 * Prepares a camera original for the web and writes it into public/img.
 *
 *   node scripts/prepare-photo.mjs <source.jpg> <public/img/target.jpg>
 *
 * The originals are ~7000px, 8–19MB Sony A7 IV frames — far too big to ship.
 * This downsizes to MAX_WIDTH and re-encodes once, at a quality high enough
 * that `next/image` can re-encode to AVIF/WebP without visible generation
 * loss. It also strips EXIF, which removes the GPS coordinates the camera
 * embedded — worth doing before these go on a public site.
 *
 * MAX_WIDTH is 3840 because the hero is full-bleed: Next's default
 * `deviceSizes` tops out at 3840, and a 1440px retina display asks for it.
 * Anything larger is bytes nobody downloads.
 */
import sharp from "sharp";

const MAX_WIDTH = 3840;
const QUALITY = 88;

const [source, target] = process.argv.slice(2);

if (!source || !target) {
  console.error("usage: node scripts/prepare-photo.mjs <source> <target>");
  process.exit(1);
}

const input = sharp(source).rotate(); // honour EXIF orientation before stripping it
const { width, height } = await input.metadata();

await input
  .resize({ width: Math.min(width, MAX_WIDTH), withoutEnlargement: true })
  .jpeg({ quality: QUALITY, mozjpeg: true, progressive: true })
  .toFile(target);

const out = await sharp(target).metadata();
console.log(
  `${source} ${width}x${height} -> ${target} ${out.width}x${out.height}`,
);
