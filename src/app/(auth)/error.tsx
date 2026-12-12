"use client";

import { TriangleAlert } from "lucide-react";
import { Button } from "@/components/ui/button";
import { AuthFrame } from "@/components/auth-frame";

export default function AuthError({ error, reset }: { error: Error; reset: () => void }) {
  return (
    <AuthFrame subtitle="Không thể xử lý yêu cầu">
      <p className="notice danger"><TriangleAlert size={14} /> {error.message || "Vui lòng thử lại."}</p>
      <Button type="button" onClick={reset} className="auth-full-button">Thử lại</Button>
    </AuthFrame>
  );
}
