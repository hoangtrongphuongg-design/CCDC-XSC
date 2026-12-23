import { Home } from "lucide-react";

/** Nút quay về trang cổng chung của nhà máy (nmbp.company). */
export function PortalHomeLink({ className }: { className?: string }) {
  return (
    <a href="https://nmbp.company" className={className ? `portal-home ${className}` : "portal-home"}>
      <Home size={16} aria-hidden="true" />
      <span>Trang chủ</span>
    </a>
  );
}
