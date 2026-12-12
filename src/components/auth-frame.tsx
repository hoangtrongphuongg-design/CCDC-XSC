import Image from "next/image";
import Link from "next/link";
import { AuthScene } from "@/components/auth-scene";

/**
 * Khung chung của đăng nhập / đăng ký / đổi mật khẩu / lỗi đăng nhập: logo 1/3 bên trái, tranh nhà máy + thẻ 2/3 bên phải.
 * Logo giữ màu xanh trên nền sáng, đúng thứ tự từ trên xuống: cụm VICEM HÀ TIÊN → kỳ lân → khẩu hiệu.
 */
export function AuthFrame({ subtitle, tab, children }: {
  subtitle: string;
  /** Có giá trị thì hiện hai tab Đăng nhập / Đăng ký. */
  tab?: "login" | "register";
  children: React.ReactNode;
}) {
  return (
    <main className="lg-page">
      <div className="lg-brand">
        <div className="lg-identity">
          <Image src="/brand/company-logo-header.png" alt="VICEM Hà Tiên" width={300} height={70} className="lg-logo-header" priority />
          <Image src="/brand/company-symbol.png" alt="Biểu tượng Kỳ Lân Xanh" width={231} height={300} className="lg-logo-symbol" priority />
          <Image src="/brand/company-slogan.png" alt="Thương hiệu xi măng đầu tiên từ 1964" width={300} height={45} className="lg-logo-slogan" priority />
        </div>
        <p className="lg-copyright">© 2026 XSC. Hệ thống nội bộ.</p>
      </div>

      <AuthScene />

      <div className="lg-form-area">
        <div className="lg-mobile-brand">
          <Image src="/brand/company-logo-header.png" alt="VICEM Hà Tiên" width={260} height={61} className="lg-logo-header" priority />
        </div>
        <section className={tab === "register" ? "lg-card is-register" : "lg-card"}>
          <header className="lg-header">
            <span className="lg-eyebrow">Hệ thống nội bộ</span>
            <h1>Quản lý CCDC – XSC</h1>
            <p>{subtitle}</p>
          </header>
          <div className="lg-body">
            {tab ? (
              <nav className="lg-tabs" aria-label="Đăng nhập hoặc đăng ký">
                <Link href="/login" className="lg-tab" aria-current={tab === "login" ? "page" : undefined}>Đăng nhập</Link>
                <Link href="/register" className="lg-tab" aria-current={tab === "register" ? "page" : undefined}>Đăng ký</Link>
              </nav>
            ) : null}
            {children}
          </div>
        </section>
      </div>
    </main>
  );
}
