import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import sharp from "sharp";

async function source(relativePath: string) {
  return readFile(new URL(`../${relativePath}`, import.meta.url), "utf8");
}

/**
 * Logo "Thương hiệu xi măng đầu tiên TỪ 1964": chữ "TỪ" là chữ trắng đặc nằm trong khối xanh. Trên nền xanh (trang đăng nhập)
 * KHÔNG được dùng \`filter: brightness(0) invert(1)\` — filter biến mọi điểm đặc thành trắng nên "TỪ" trắng-trên-khối-trắng biến mất.
 * Bản trắng riêng (\`company-slogan-white.png\`) có "TỪ" là phần TRONG SUỐT trong khối trắng.
 */
test("bản logo trắng dùng ở trang đăng nhập; không còn filter làm mất chữ 'TỪ'", async () => {
  const showcase = await source("src/components/auth-showcase.tsx");
  assert.match(showcase, /src="\/brand\/company-slogan-white\.png"/);
  assert.match(await source("src/app/(auth)/login/page.tsx"), /\/brand\/company-slogan-white\.png/);
  const css = await source("src/app/ui-current.css");
  assert.doesNotMatch(css, /\.company-slogan \{[^}]*filter/, "logo slogan trên nền xanh không dùng filter");
  assert.doesNotMatch(css, /\.auth-mobile-brand > img:last-child \{[^}]*filter/, "logo slogan bản điện thoại không dùng filter");
});

test("ảnh logo: bản xanh có nền trong suốt; bản trắng chỉ gồm điểm trắng và có chữ 'TỪ' trong suốt giữa khối trắng", async () => {
  const blue = await sharp(await readFile(new URL("../public/brand/company-slogan.png", import.meta.url))).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  const white = await sharp(await readFile(new URL("../public/brand/company-slogan-white.png", import.meta.url))).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  assert.equal(white.info.width, blue.info.width);
  assert.equal(white.info.height, blue.info.height);
  assert.equal(blue.data[3], 0, "bản xanh: góc ảnh trong suốt");
  let nonWhiteOpaque = 0;
  for (let i = 0; i < white.data.length; i += 4) {
    if (white.data[i + 3] > 0 && (white.data[i] !== 255 || white.data[i + 1] !== 255 || white.data[i + 2] !== 255)) nonWhiteOpaque += 1;
  }
  assert.equal(nonWhiteOpaque, 0, "bản trắng chỉ có điểm trắng (độ trong suốt thay đổi theo nét chữ)");
  // "TỪ": trong bản xanh có điểm trắng đặc; ở cùng vị trí bản trắng phải trong suốt.
  let tuHoles = 0;
  for (let i = 0; i < blue.data.length; i += 4) {
    const isWhiteInk = blue.data[i] > 245 && blue.data[i + 1] > 245 && blue.data[i + 2] > 245 && blue.data[i + 3] > 245;
    if (isWhiteInk && white.data[i + 3] < 10) tuHoles += 1;
  }
  assert.ok(tuHoles > 300, `chữ "TỪ" phải là phần trong suốt của bản trắng (tìm thấy ${tuHoles} điểm)`);
});
