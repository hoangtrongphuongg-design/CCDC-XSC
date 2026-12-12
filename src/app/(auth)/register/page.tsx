import { and, eq, inArray } from "drizzle-orm";
import { db } from "@/lib/db";
import { groups } from "@/lib/db/schema";
import { getGroupCategory, groupSortOrder, OPERATIONAL_GROUP_CODES } from "@/lib/group-structure";
import { AuthFrame } from "@/components/auth-frame";
import { RegisterForm } from "./register-form";

export const dynamic = "force-dynamic";

export default async function RegisterPage() {
  const operationalRows = await db
    .select({ id: groups.id, code: groups.code, name: groups.name })
    .from(groups)
    .where(and(eq(groups.isActive, true), eq(groups.isSystem, false), inArray(groups.code, [...OPERATIONAL_GROUP_CODES])));

  const registrationGroups = operationalRows
    .map((group) => ({ ...group, category: getGroupCategory(group.code) }))
    .sort((a, b) => groupSortOrder(a.code) - groupSortOrder(b.code) || a.name.localeCompare(b.name, "vi"));
  return (
    <AuthFrame subtitle="Tạo tài khoản mới" tab="register">
      <RegisterForm groups={registrationGroups} />
      <p className="lg-note">Tài khoản mới chờ quản trị viên duyệt. Không dùng chung tài khoản giữa nhiều người.</p>
    </AuthFrame>
  );
}
