import { Home } from "lucide-react";
import { redirect } from "next/navigation";
import { getAuthContext } from "@/lib/auth/session";
import { AuthFrame } from "@/components/auth-frame";
import { LoginForm } from "./login-form";

export default async function LoginPage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const auth = await getAuthContext();
  if (auth?.accountStatus === "active" && auth.mustChangePassword) redirect("/change-password");
  if (auth?.accountStatus === "active") redirect("/dashboard");
  const params = await searchParams;

  return (
    <AuthFrame subtitle="Hệ thống quản lý dụng cụ xưởng" tab="login">
      {params["het-phien"] ? <p className="login-ended" role="status">Phiên đăng nhập đã hết. Trên máy tính, mỗi lần đăng nhập dùng được 12 giờ, mời bạn đăng nhập lại.</p> : null}
      {params.status === "pending" ? <p className="notice warning">Tài khoản đang chờ quản trị viên duyệt.</p> : null}
      {params.status === "blocked" || params.status === "rejected" ? <p className="notice danger">Tài khoản đã bị khóa hoặc từ chối.</p> : null}
      {params.passwordChanged ? <p className="notice success">Đã đổi mật khẩu. Vui lòng đăng nhập lại.</p> : null}
      {params.reason === "missing_cookie" ? <p className="notice warning">Phiên đăng nhập không được trình duyệt gửi lại (AUTH-C01).</p> : null}
      {params.reason === "invalid_token" ? <p className="notice warning">Cookie còn nhưng chữ ký/thời hạn phiên không hợp lệ (AUTH-C02).</p> : null}
      {params.reason === "session_version_mismatch" ? <p className="notice warning">Phiên đã bị vô hiệu do phiên bản quyền/tài khoản thay đổi (AUTH-C03).</p> : null}
      {params.reason === "user_not_found" || params.reason === "missing_subject" ? <p className="notice warning">Phiên đăng nhập không còn khớp tài khoản (AUTH-C04).</p> : null}
      <LoginForm />
      <p className="lg-note">Điện thoại luôn giữ đăng nhập. Máy tính tự đăng xuất sau 12 giờ.</p>
      <a href="https://nmbp.company" className="login-home"><Home size={18} aria-hidden="true" />Về trang chủ</a>
    </AuthFrame>
  );
}
