import sharp from "sharp";
const dir = "public/images/";
for (const [name, output, width, quality] of [
  ["front", "operator-mobile", 420, 83],
  ["front", "operator-desktop", 720, 88],
  ["coast", "coast-card", 720, 80],
  ["hangar", "hangar-mobile", 860, 77],
]) {
  await sharp(dir + name + ".webp")
    .resize(width)
    .webp({ quality, effort: 5 })
    .toFile(dir + output + ".webp");
}
