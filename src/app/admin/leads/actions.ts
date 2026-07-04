"use server";

import { revalidatePath } from "next/cache";
import { requireAdmin } from "@/lib/admin-auth";
import { LEAD_STATUSES } from "@/lib/constants";
import { prisma } from "@/lib/prisma";

export async function updateLeadStatus(formData: FormData) {
  await requireAdmin();
  const id = String(formData.get("id"));
  const status = String(formData.get("status"));
  if (!(status in LEAD_STATUSES)) throw new Error("Неизвестный статус");
  await prisma.lead.update({ where: { id }, data: { status } });
  revalidatePath("/admin/leads");
  revalidatePath("/admin");
}
