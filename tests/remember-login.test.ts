import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import { SESSION_TTL_SECONDS } from "../src/lib/constants";

async function source(relativePath: string) {
  return readFile(new URL(`../${relativePath}`, import.meta.url), "utf8");
}

test("phiên đăng nhập 8 giờ, không còn ghi nhớ 30 ngày", async () => {
  assert.equal(SESSION_TTL_SECONDS, 8 * 60 * 60);
  assert.doesNotMatch(await source("src/app/(auth)/login/login-form.tsx"), /name="remember"/);
  assert.doesNotMatch(await source("src/app/(auth)/login/actions.ts"), /remember/);
  assert.doesNotMatch(await source("src/lib/constants.ts"), /REMEMBER/);
});

test("JWT và cookie cùng hạn; phiên 30 ngày cấp từ trước cũng bị cắt ở 8 giờ; vẫn kiểm sessionVersion", async () => {
  const session = await source("src/lib/auth/session.ts");
  assert.match(session, /maxTokenAge: SESSION_TTL_SECONDS/, "token cũ quá 8 giờ bị từ chối");
  assert.match(session, /maxAge: SESSION_TTL_SECONDS/);
  assert.match(session, /httpOnly: true/);
  assert.match(session, /sessionVersion/, "đổi quyền / mật khẩu vẫn vô hiệu phiên cũ");
});
