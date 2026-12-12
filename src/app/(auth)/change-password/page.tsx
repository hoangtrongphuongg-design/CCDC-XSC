import { redirect } from "next/navigation";
import { changeOwnPasswordAction, logoutAction } from "@/actions/auth";
import { getAuthContext } from "@/lib/auth/session";
import { Button } from "@/components/ui/button";
import { FormField } from "@/components/ui/form-field";
import { AuthFrame } from "@/components/auth-frame";
import { PasswordInput } from "@/components/password-input";

export default async function ChangePasswordPage() {
  const auth = await getAuthContext();
  if (!auth || auth.accountStatus !== "active") redirect("/login");
  if (!auth.mustChangePassword) redirect("/dashboard");
  return (
    <AuthFrame subtitle="Đặt mật khẩu mới trước khi tiếp tục">
      <form action={changeOwnPasswordAction} className="auth-form">
        <FormField label="Mật khẩu tạm hiện tại" required><PasswordInput name="currentPassword" autoComplete="current-password" /></FormField>
        <FormField label="Mật khẩu mới" required hint="Từ 8 đến 72 ký tự."><PasswordInput name="newPassword" autoComplete="new-password" /></FormField>
        <FormField label="Nhập lại mật khẩu mới" required><PasswordInput name="confirmPassword" autoComplete="new-password" /></FormField>
        <Button type="submit" size="lg">Lưu mật khẩu mới</Button>
      </form>
      <form action={logoutAction}><Button type="submit" variant="ghost" className="auth-full-button">Đăng xuất</Button></form>
      <p className="lg-note">Mật khẩu mới không được chia sẻ cho người khác.</p>
    </AuthFrame>
  );
}
