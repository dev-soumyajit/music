/**
 * Asset pipeline (Phase 1).
 *
 * Reads untouched client originals from public/assets/originals and writes
 * optimized WebP derivatives to public/assets/{images,albums,branding}.
 * Also emits src/data/generated/image-manifest.json (dimensions + blur
 * placeholders) which the data layer reads.
 *
 * Originals are never modified. Re-run with: npm run assets
 */
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const ORIGINALS = path.join(root, "public/assets/originals");
const OUT = path.join(root, "public/assets");
const MANIFEST = path.join(root, "src/data/generated/image-manifest.json");

const MAX_WIDTH = 2400;

/**
 * crop: fractional region of the (EXIF-rotated) original { left, top, width, height }
 * grade: "stage" deepens blacks for stage photography, "lift" opens up flat
 *        phone photos, "none" leaves tone untouched.
 */
const photos = [
  // Live
  { id: "live-tenor-spotlight", file: "photos/c8fd796d.jpeg", grade: "stage" },
  {
    id: "hero-wide",
    file: "photos/c8fd796d.jpeg",
    crop: { left: 0, top: 0.04, width: 1, height: 0.5625 },
    grade: "stage",
  },
  { id: "live-tenor-profile", file: "photos/fc6912d3.jpg", grade: "stage" },
  { id: "live-soprano-blue", file: "photos/6b646f26.jpg", grade: "stage" },
  { id: "stage-bethesda-blues-jazz", file: "photos/b4ea9316.jpg", grade: "stage" },
  { id: "live-blues-alley", file: "photos/3f25246d.jpg", grade: "none" },
  { id: "live-blues-alley-sepia", file: "photos/cc504ce3.jpg", grade: "none" },
  { id: "live-capsule-stage", file: "photos/36547da5.jpg", grade: "stage" },
  { id: "live-trio-stage", file: "photos/93435d05.jpg", grade: "stage" },
  { id: "live-outdoor-festival", file: "photos/501676d1.jpg", grade: "lift" },
  { id: "live-club-tenor", file: "photos/51cff15a.jpg", grade: "none" },
  { id: "live-2-silos", file: "photos/d2e59949.jpg", grade: "none" },
  // Portraits
  { id: "portrait-sax-foreground", file: "photos/onesheet-portrait.jpg", grade: "none" },
  { id: "portrait-soprano-closeup", file: "photos/5366a58d.jpg", grade: "stage" },
  { id: "portrait-steps-tenor", file: "photos/4e611ed8.jpg", grade: "none" },
  { id: "portrait-rock-tenor", file: "photos/db980e90.jpg", grade: "none" },
  // Moments
  { id: "white-house-holidays-2015", file: "photos/3a944e5a.jpg", grade: "none" },
  { id: "band-old-ox-brewery", file: "photos/0d528463.jpg", grade: "none" },
  { id: "group-keystone-korner", file: "photos/6c003396.jpg", grade: "none" },
  { id: "backstage-meeting", file: "photos/1e147f58.jpg", grade: "lift" },
  { id: "pavilion-portrait", file: "photos/39e7e5bc.jpg", grade: "lift" },
  { id: "orchestra-soloist", file: "photos/6722e4a6.jpg", grade: "lift" },
  { id: "early-days", file: "photos/480f6531.jpg", grade: "none" },
  // Production
  {
    // The source file carries a thin black frame; crop it away.
    id: "av-general-session",
    file: "photos/017c31cb.jpeg",
    crop: { left: 0.004, top: 0.03, width: 0.992, height: 0.94 },
    grade: "none",
  },
  { id: "av-monitor-world", file: "photos/497922a2.jpeg", grade: "stage" },
  { id: "av-ballroom-stage", file: "photos/6c8c05f9.jpg", grade: "none" },
];

const albums = [{ id: "cover-beautiful-daze", file: "albums/beautiful-daze-cover.jpg" }];

function applyGrade(img, grade) {
  if (grade === "stage") {
    // Slightly deeper blacks + a touch more saturation; keeps highlights.
    return img.linear(1.06, -6).modulate({ saturation: 1.06 });
  }
  if (grade === "lift") {
    return img.normalise({ lower: 1, upper: 99.5 }).modulate({ saturation: 1.04 });
  }
  return img;
}

async function blur(buffer) {
  const tiny = await sharp(buffer).resize(16, 16, { fit: "inside" }).webp({ quality: 40 }).toBuffer();
  return `data:image/webp;base64,${tiny.toString("base64")}`;
}

async function processImage({ id, file, crop, grade = "none" }, outDir, publicDir) {
  const input = path.join(ORIGINALS, file);
  // Bake EXIF orientation first so crops are measured on the upright image.
  const upright = await sharp(input).rotate().toBuffer();
  let img = sharp(upright);
  const meta = await img.metadata();
  if (crop) {
    img = img.extract({
      left: Math.round(crop.left * meta.width),
      top: Math.round(crop.top * meta.height),
      width: Math.round(crop.width * meta.width),
      height: Math.round(crop.height * meta.height),
    });
  }
  img = applyGrade(img.resize({ width: MAX_WIDTH, withoutEnlargement: true }), grade);
  const out = await img.webp({ quality: 82, effort: 5 }).toBuffer({ resolveWithObject: true });
  await writeFile(path.join(outDir, `${id}.webp`), out.data);
  return {
    src: `${publicDir}/${id}.webp`,
    width: out.info.width,
    height: out.info.height,
    blurDataURL: await blur(out.data),
    original: `/assets/originals/${file}`,
  };
}

async function branding() {
  const dir = path.join(OUT, "branding");
  await mkdir(dir, { recursive: true });
  const src = path.join(ORIGINALS, "branding/logo-original.png");

  // Full lockup (mark + wordmark), untouched apart from PNG recompression.
  const full = await sharp(src).png().toBuffer({ resolveWithObject: true });
  await writeFile(path.join(dir, "logo-full.png"), full.data);

  // Monogram only: the saxophone "R" occupies the upper-centre of the lockup.
  const meta = await sharp(src).metadata();
  const mark = await sharp(src)
    .extract({
      left: Math.round(meta.width * 0.285),
      top: 0,
      width: Math.round(meta.width * 0.44),
      height: Math.round(meta.height * 0.655),
    })
    .png()
    .toBuffer({ resolveWithObject: true });
  await writeFile(path.join(dir, "logo-mark.png"), mark.data);

  // App icon: brass-free white mark on obsidian.
  const iconMark = await sharp(mark.data).resize({ width: 300, height: 300, fit: "inside" }).toBuffer();
  await sharp({ create: { width: 512, height: 512, channels: 4, background: "#0B0B0B" } })
    .composite([{ input: iconMark, gravity: "centre" }])
    .png()
    .toFile(path.join(root, "src/app/icon.png"));

  return {
    full: { src: "/assets/branding/logo-full.png", width: full.info.width, height: full.info.height },
    mark: { src: "/assets/branding/logo-mark.png", width: mark.info.width, height: mark.info.height },
  };
}

async function main() {
  const imagesDir = path.join(OUT, "images");
  const albumsDir = path.join(OUT, "albums");
  await mkdir(imagesDir, { recursive: true });
  await mkdir(albumsDir, { recursive: true });
  await mkdir(path.dirname(MANIFEST), { recursive: true });

  const manifest = { images: {}, branding: {} };
  for (const p of photos) {
    manifest.images[p.id] = await processImage(p, imagesDir, "/assets/images");
    console.log("image ", p.id, manifest.images[p.id].width, "x", manifest.images[p.id].height);
  }
  for (const a of albums) {
    manifest.images[a.id] = await processImage(a, albumsDir, "/assets/albums");
    console.log("album ", a.id);
  }
  manifest.branding = await branding();
  await writeFile(MANIFEST, JSON.stringify(manifest, null, 2) + "\n");
  console.log("manifest written:", path.relative(root, MANIFEST));
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
