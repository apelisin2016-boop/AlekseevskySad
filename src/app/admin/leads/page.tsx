import { prisma } from "@/lib/prisma";
import { formatDateTime } from "@/lib/format";
import {
  LEAD_SOURCES,
  LEAD_STATUSES,
  type LeadSource,
  type LeadStatus,
} from "@/lib/constants";
import { LeadStatusBadge } from "@/components/admin/StatusBadge";
import { updateLeadStatus } from "./actions";

export const dynamic = "force-dynamic";

export default async function AdminLeadsPage() {
  const leads = await prisma.lead.findMany({
    orderBy: { createdAt: "desc" },
    take: 200,
  });

  return (
    <div>
      <h1 className="font-serif text-2xl font-bold text-pine-900">Заявки</h1>
      <p className="mt-1 text-sm text-pine-500">
        Обращения с формы обратной связи и запросы обратного звонка
      </p>

      <ul className="mt-5 space-y-3">
        {leads.map((lead) => {
          const phoneDigits = lead.phone.replace(/[^\d+]/g, "");
          return (
            <li key={lead.id} className="card p-4">
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <p className="font-semibold text-pine-900">
                    {lead.name}
                    <a href={`tel:${phoneDigits}`} className="ml-2 font-medium text-pine-700 underline">
                      {lead.phone}
                    </a>
                  </p>
                  <p className="mt-0.5 text-xs text-pine-500">
                    {formatDateTime(lead.createdAt)} ·{" "}
                    {LEAD_SOURCES[lead.source as LeadSource] ?? lead.source}
                  </p>
                </div>
                <LeadStatusBadge status={lead.status as LeadStatus} />
              </div>
              {lead.message && (
                <p className="mt-2 rounded-lg bg-cream-200/60 p-2.5 text-sm text-pine-900">
                  {lead.message}
                </p>
              )}
              <form action={updateLeadStatus} className="mt-3 flex items-center gap-2">
                <input type="hidden" name="id" value={lead.id} />
                <label htmlFor={`lead-status-${lead.id}`} className="sr-only">Статус заявки</label>
                <select
                  id={`lead-status-${lead.id}`}
                  name="status"
                  defaultValue={lead.status}
                  className="input w-auto py-1.5 text-sm"
                >
                  {Object.entries(LEAD_STATUSES).map(([key, label]) => (
                    <option key={key} value={key}>{label}</option>
                  ))}
                </select>
                <button type="submit" className="btn-secondary px-3 py-1.5 text-xs">OK</button>
              </form>
            </li>
          );
        })}
      </ul>
      {leads.length === 0 && (
        <p className="card mt-5 p-6 text-center text-sm text-pine-500">Заявок пока нет</p>
      )}
    </div>
  );
}
