import type { AuditIssue } from "@/lib/auditor/rubric";
import type { Locale } from "@/lib/i18n/dictionaries";

export interface IssueSelectionResult {
  activeIssueId: string | null;
  unknownRequestedId: string | null;
}

/**
 * Resolves the initially expanded/selected pin ID from `?issue=` query param.
 * Unknown IDs safely fall back to the top-ranked issue while preserving the requested token for an inline notice.
 */
export function resolveInitialIssueId(
  issues: AuditIssue[],
  rawRequested?: string | string[] | null
): IssueSelectionResult {
  const firstId = issues[0]?.id ?? null;
  const candidate = Array.isArray(rawRequested) ? rawRequested[0] : rawRequested;
  const trimmed = candidate?.trim();

  if (!trimmed) {
    return { activeIssueId: firstId, unknownRequestedId: null };
  }

  const found = issues.find((item) => item.id === trimmed);
  if (found) {
    return { activeIssueId: found.id, unknownRequestedId: null };
  }

  return { activeIssueId: firstId, unknownRequestedId: trimmed };
}

export function buildAuditReportPath(
  auditId: string,
  locale: Locale,
  issueId?: string | null
): string {
  const params = new URLSearchParams({ lang: locale });
  if (issueId) {
    params.set("issue", issueId);
  }
  return `/audit/${encodeURIComponent(auditId)}?${params.toString()}`;
}
