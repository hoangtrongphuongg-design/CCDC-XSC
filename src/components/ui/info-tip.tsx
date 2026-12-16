import * as React from "react";
import { Info } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Biểu tượng ⓘ hiện ghi chú khi rê chuột HOẶC khi được focus (Tab bàn phím / chạm trên điện thoại).
 * Thuần CSS (.info-tip ở ui-current.css), dùng được trong Server Component.
 */
export function InfoTip({ id, label, children, align = "start", className }: {
  id: string;
  label: string;
  children: React.ReactNode;
  align?: "start" | "end";
  className?: string;
}) {
  return (
    <span className={cn("info-tip", className)} data-align={align}>
      <button type="button" className="info-tip-trigger" aria-label={label} aria-describedby={id}>
        <Info size={16} aria-hidden="true" />
      </button>
      <span role="tooltip" id={id} className="info-tip-bubble">{children}</span>
    </span>
  );
}
