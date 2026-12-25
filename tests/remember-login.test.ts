import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import { sessionSecondsFor } from "../src/lib/session-device";

async function source(relativePath: string) {
  return readFile(new URL(`../${relativePath}`, import.meta.url), "utf8");
}

test("máy tính 12 giờ, điện thoại luôn giữ đăng nhập, không có ô ghi nhớ riêng", async () => {
  assert.equal(sessionSecondsFor("Mozilla/5.0 (Windows NT 10.0; Win64; x64) Chrome/143.0 Safari/537.36"), 12 * 3600);
  assert.equal(sessionSecondsFor(null), 12 * 3600);
  assert.equal(sessionSecondsFor("Mozilla/5.0 (Linux; Android 15) Chrome/143.0 Mobile Safari/537.36"), 400 * 86400);
  assert.equal(sessionSecondsFor("Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) Version/18.0 Safari/605.1.15", "a=1; man-hinh-cam-ung=1"), 400 * 86400);
  assert.equal(sessionSecondsFor("Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) Version/18.0 Safari/605.1.15", "a=1"), 12 * 3600);
  assert.equal(sessionSecondsFor("Mozilla/5.0 (Windows NT 10.0; Win64; x64) Chrome/143.0 Safari/537.36", "man-hinh-cam-ung=1"), 12 * 3600);
  assert.equal(sessionSecondsFor("Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) Mobile/15E148"), 400 * 86400);
  assert.doesNotMatch(await source("src/app/(auth)/login/login-form.tsx"), /name="remember"/);
  assert.doesNotMatch(await source("src/app/(auth)/login/actions.ts"), /remember/);
  assert.doesNotMatch(await source("src/lib/constants.ts"), /REMEMBER/);
});

test("JWT và cookie cùng hạn; vẫn kiểm sessionVersion", async () => {
  const session = await source("src/lib/auth/session.ts");
  assert.match(session, /maxTokenAge: PHONE_SESSION_SECONDS/);
  assert.match(session, /maxAge: seconds/);
  assert.match(session, /httpOnly: true/);
  assert.match(session, /sessionVersion/, "đổi quyền / mật khẩu vẫn vô hiệu phiên cũ");
});
