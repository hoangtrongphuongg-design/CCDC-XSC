import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import sharp from "sharp";

async function source(relativePath: string) {
  return readFile(new URL(`../${relativePath}`, import.meta.url), "utf8");
}

/**
 * Trang đăng nhập: logo XANH trên nền sáng, đúng thứ tự cụm VICEM HÀ TIÊN → kỳ lân → khẩu hiệu.
 * Khẩu hiệu "TỪ 1964" có chữ "TỪ" trắng đặc trong khối xanh: không đổi màu bằng filter (filter làm "TỪ" biến mất).
 */
test("logo đăng nhập đúng thứ tự, giữ màu xanh, không filter", async () => {
  const frame = await source("src/components/auth-frame.tsx");
  const order = ["company-logo-header.png", "company-symbol.png", "company-slogan.png"].map((name) => frame.indexOf(`/brand/${name}`));
  assert.ok(order.every((at) => at >= 0), "đủ ba phần logo");
  assert.deepEqual([...order].sort((a, b) => a - b), order, "cụm VICEM HÀ TIÊN → kỳ lân → khẩu hiệu");
  const css = await source("src/app/ui-current.css");
  assert.doesNotMatch(css, /\.lg-(logo|brand|identity|mobile-brand)[^{]*\{[^}]*filter/, "không đổi màu logo");
});

test("bốn trang đăng nhập / đăng ký / đổi mật khẩu / lỗi dùng chung một khung", async () => {
  for (const file of ["login/page.tsx", "register/page.tsx", "change-password/page.tsx", "error.tsx"]) {
    assert.match(await source(`src/app/(auth)/${file}`), /<AuthFrame /, file);
  }
});

test("ảnh khẩu hiệu: nền trong suốt, chữ 'TỪ' trắng đặc trong khối xanh", async () => {
  const { data } = await sharp(await readFile(new URL("../public/brand/company-slogan.png", import.meta.url))).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  assert.equal(data[3], 0, "góc ảnh trong suốt");
  let whiteInk = 0;
  for (let i = 0; i < data.length; i += 4) {
    if (data[i] > 245 && data[i + 1] > 245 && data[i + 2] > 245 && data[i + 3] > 245) whiteInk += 1;
  }
  assert.ok(whiteInk > 300, `chữ "TỪ" phải còn trong ảnh (tìm thấy ${whiteInk} điểm trắng)`);
});
