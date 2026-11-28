import { notFound } from "next/navigation";
import { AuditReportClient } from "@/components/AuditReportClient";
import { getSampleAuditById, SAMPLE_AUDITS } from "@/lib/auditor/sample-audits";
import { resolveInitialIssueId } from "@/lib/auditor/selection";
import { getStoredAuditById } from "@/lib/auditor/store";
import { resolveLocale } from "@/lib/i18n/dictionaries";

export const dynamicParams = true;

export function generateStaticParams() {
  return SAMPLE_AUDITS.map((sample) => ({ id: sample.id }));
}

export default async function AuditDetailPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{
    lang?: string | string[];
    issue?: string | string[];
  }>;
}) {
  const { id } = await params;
  const resolvedSearch = await searchParams;
  const audit = getSampleAuditById(id) ?? getStoredAuditById(id);

  if (!audit) {
    notFound();
  }

  const initialLocale = resolveLocale(resolvedSearch.lang);
  const { activeIssueId, unknownRequestedId } = resolveInitialIssueId(
    audit.issues,
    resolvedSearch.issue
  );

  return (
    <AuditReportClient
      initialLocale={initialLocale}
      audit={audit}
      initialIssueId={activeIssueId}
      unknownRequestedIssueId={unknownRequestedId}
    />
  );
}
