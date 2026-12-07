import sharp from 'sharp';
const [,, file, h = '1400', prefix] = process.argv;
const img = sharp(file); const m = await img.metadata();
const step = Number(h); let i = 0;
for (let top = 0; top < m.height; top += step, i++) {
  await sharp(file).extract({ left: 0, top, width: m.width, height: Math.min(step, m.height - top) }).toFile(`${prefix}-${i}.png`);
}
console.log(i, 'slices');
